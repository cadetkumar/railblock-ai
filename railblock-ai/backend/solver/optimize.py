#!/usr/bin/env python3
"""
RailBlock AI – Phase 3
Google OR-Tools CP-SAT Optimization Solver

This script is invoked by the Node.js backend via child_process.spawn().
It reads a JSON problem description from stdin, builds a real CP-SAT model,
solves it, and writes a JSON result to stdout.

SAFETY NOTICE:
  - This script NEVER connects to MongoDB.
  - This script NEVER contacts railway systems.
  - This script ONLY performs mathematical optimization.
  - All results require human review before any action is taken.

Input  (stdin) : JSON matching SolverInput contract
Output (stdout): JSON matching SolverOutput contract
Errors (stderr): diagnostic messages (not exposed to API clients)
"""

import sys
import json
import time

def solve(problem: dict) -> dict:
    """Build and solve the CP-SAT model. Returns a SolverOutput dict."""
    from ortools.sat.python import cp_model

    tasks = {t["taskId"]: t for t in problem.get("tasks", [])}
    blocks = {b["blockId"]: b for b in problem.get("blocks", [])}
    feasible_pairs = problem.get("feasiblePairs", [])
    conflicting_blocks = problem.get("conflictingBlocks", [])
    resource_capacities = {r["resourceId"]: r["capacity"] for r in problem.get("resourceCapacities", [])}
    weights = problem.get("weights", {})
    time_limit = float(problem.get("timeLimitSeconds", 10))

    # ── Coefficient scaling ──────────────────────────────────────────────────
    # CP-SAT requires integer coefficients. We scale all weights × 1000.
    SCALE = 1000

    w_priority      = int(weights.get("priority",      0.40) * SCALE)
    w_critical      = int(weights.get("criticalCoverage", 0.25) * SCALE)
    w_asset         = int(weights.get("assetCriticality", 0.15) * SCALE)
    w_block_penalty = int(weights.get("blockCountPenalty", 0.05) * SCALE)
    w_unused_pen    = int(weights.get("unusedCapacityPenalty", 0.05) * SCALE)

    model = cp_model.CpModel()
    start_time = time.time()

    # ── Decision variables ───────────────────────────────────────────────────
    # x[(taskId, blockId)] = 1 iff task is assigned to block
    # Only created for feasible pairs from Phase 2.
    x = {}
    for pair in feasible_pairs:
        tid = pair["taskId"]
        bid = pair["blockId"]
        if tid in tasks and bid in blocks:
            x[(tid, bid)] = model.new_bool_var(f"x_{tid}_{bid}")

    # z[blockId] = 1 iff block is selected (any task assigned)
    z = {}
    for bid in blocks:
        z[bid] = model.new_bool_var(f"z_{bid}")

    # ── Hard Constraint 1: Task uniqueness ───────────────────────────────────
    # Each task is assigned to at most one block.
    for tid in tasks:
        task_vars = [x[(tid, bid)] for bid in blocks if (tid, bid) in x]
        if task_vars:
            model.add(sum(task_vars) <= 1)

    # ── Hard Constraint 2: Block capacity ────────────────────────────────────
    # Total task duration within a block ≤ block duration.
    for bid, block in blocks.items():
        block_cap = int(block["duration"])
        assigned_vars = [(x[(tid, bid)], int(tasks[tid]["duration"]))
                         for tid in tasks if (tid, bid) in x]
        if assigned_vars:
            model.add(
                sum(dur * var for var, dur in assigned_vars) <= block_cap
            )

    # ── Hard Constraint 3: Block activation ──────────────────────────────────
    # x[t,b] = 1 implies z[b] = 1
    for (tid, bid), var in x.items():
        model.add_implication(var, z[bid])

    # Ensure unused block variables stay 0 when no tasks assigned
    for bid in blocks:
        block_x_vars = [x[(tid, bid)] for tid in tasks if (tid, bid) in x]
        if block_x_vars:
            # z[b] <= sum(x[t,b]) — block can only be 1 if at least one task assigned
            model.add(z[bid] <= sum(block_x_vars))
        else:
            # No feasible tasks for this block — force z=0
            model.add(z[bid] == 0)

    # ── Hard Constraint 4: Conflicting (overlapping) blocks ──────────────────
    # Two blocks on the same track/section with overlapping times cannot both be selected.
    for pair in conflicting_blocks:
        if len(pair) == 2 and pair[0] in z and pair[1] in z:
            model.add(z[pair[0]] + z[pair[1]] <= 1)

    # ── Hard Constraint 5: Resource capacity ─────────────────────────────────
    # For each resource, the number of tasks using it within a block ≤ capacity.
    resource_usage: dict[tuple, list] = {}
    for pair in feasible_pairs:
        tid, bid = pair["taskId"], pair["blockId"]
        if (tid, bid) not in x:
            continue
        for rid in pair.get("resourceIds", []):
            key = (rid, bid)
            resource_usage.setdefault(key, []).append(x[(tid, bid)])

    for (rid, bid), vars_list in resource_usage.items():
        cap = resource_capacities.get(rid, 1)
        model.add(sum(vars_list) <= cap)

    # ── Objective function ───────────────────────────────────────────────────
    # Maximize a weighted sum of assignment values.
    # All terms are integer-scaled to maintain CP-SAT integer arithmetic.
    objective_terms = []

    for (tid, bid), var in x.items():
        task = tasks[tid]
        block = blocks[bid]

        priority_score = int(task.get("priorityScore", 0))   # already 0–100
        is_critical    = 1 if task.get("safetyCritical", False) else 0
        asset_crit     = int(task.get("assetCriticality", 0))  # 1–10

        # Priority contribution (scaled)
        coeff = w_priority * priority_score

        # Safety-critical coverage bonus
        coeff += w_critical * is_critical * 100

        # Asset criticality contribution (normalized /10, scaled)
        coeff += w_asset * asset_crit * 10

        if coeff > 0:
            objective_terms.append(coeff * var)

    # Block count penalty — penalise opening many blocks
    for bid, zvar in z.items():
        if w_block_penalty > 0:
            objective_terms.append(-w_block_penalty * 100 * zvar)

    # Unused capacity penalty — model unused minutes as a penalty
    # unused[b] = duration[b] * z[b] - sum(duration[t] * x[t,b])
    if w_unused_pen > 0:
        for bid, block in blocks.items():
            block_dur = int(block["duration"])
            task_dur_sum = [
                int(tasks[tid]["duration"]) * x[(tid, bid)]
                for tid in tasks if (tid, bid) in x
            ]
            if task_dur_sum:
                # unused = block_dur * z[b] - sum(dur * x[t,b])
                # penalise: -w_unused_pen * unused / block_dur  (normalised)
                # We approximate: penalise per unused minute
                unused_penalty_per_min = max(1, w_unused_pen // block_dur)
                # Add penalty: -penalty * (block_dur * z[b] - sum)
                # = -penalty * block_dur * z[b] + penalty * sum
                objective_terms.append(-unused_penalty_per_min * block_dur * z[bid])
                for dur_expr in task_dur_sum:
                    objective_terms.append(unused_penalty_per_min * dur_expr)

    if objective_terms:
        model.maximize(sum(objective_terms))

    # ── Solver configuration ─────────────────────────────────────────────────
    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = time_limit
    solver.parameters.random_seed = 42
    solver.parameters.num_search_workers = 1   # deterministic

    # ── Solve ────────────────────────────────────────────────────────────────
    status_code = solver.solve(model)
    runtime_ms = int((time.time() - start_time) * 1000)

    # ── Map status ───────────────────────────────────────────────────────────
    status_map = {
        cp_model.OPTIMAL:       "OPTIMAL",
        cp_model.FEASIBLE:      "FEASIBLE",
        cp_model.INFEASIBLE:    "INFEASIBLE",
        cp_model.MODEL_INVALID: "MODEL_INVALID",
        cp_model.UNKNOWN:       "UNKNOWN",
    }
    status_str = status_map.get(status_code, "UNKNOWN")

    # ── Extract selected assignments ─────────────────────────────────────────
    selected_assignments = []
    selected_block_ids = set()

    if status_code in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        for (tid, bid), var in x.items():
            if solver.value(var) == 1:
                selected_assignments.append({"taskId": tid, "blockId": bid})
                selected_block_ids.add(bid)

    # ── Build result ─────────────────────────────────────────────────────────
    result = {
        "status": status_str,
        "runtimeMs": runtime_ms,
        "selectedAssignments": selected_assignments,
        "selectedBlockIds": list(selected_block_ids),
        "solverStats": {
            "variables": len(model.proto.variables),
            "constraints": len(model.proto.constraints),
        },
    }

    if status_code in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        result["objectiveValue"] = int(solver.objective_value)
        result["bestBound"] = int(solver.best_objective_bound)

    return result


def main():
    try:
        raw = sys.stdin.read()
        problem = json.loads(raw)
    except json.JSONDecodeError as e:
        print(json.dumps({"error": f"Invalid JSON input: {e}"}), file=sys.stdout)
        sys.exit(1)

    try:
        result = solve(problem)
        print(json.dumps(result))
        sys.stdout.flush()
    except Exception as e:
        import traceback
        print(traceback.format_exc(), file=sys.stderr)
        sys.stderr.flush()
        print(json.dumps({"error": f"Solver error: {str(e)}"}), file=sys.stdout)
        sys.exit(2)


if __name__ == "__main__":
    main()
