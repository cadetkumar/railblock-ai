// src/optimization/solver/solver.validator.ts

/**
 * Zod schema for validating Python solver JSON output.
 * Never trust subprocess JSON blindly — always validate.
 */

import { z } from 'zod';

const solverStatusSchema = z.enum([
  'OPTIMAL',
  'FEASIBLE',
  'INFEASIBLE',
  'MODEL_INVALID',
  'UNKNOWN',
]);

const selectedAssignmentSchema = z.object({
  taskId: z.string().min(1),
  blockId: z.string().min(1),
});

export const solverOutputSchema = z.object({
  status: solverStatusSchema,
  runtimeMs: z.number().int().min(0),
  selectedAssignments: z.array(selectedAssignmentSchema),
  selectedBlockIds: z.array(z.string()),
  solverStats: z
    .object({
      variables: z.number().int().min(0),
      constraints: z.number().int().min(0),
    })
    .optional(),
  objectiveValue: z.number().int().optional(),
  bestBound: z.number().int().optional(),
  error: z.string().optional(),
});

export type ValidatedSolverOutput = z.infer<typeof solverOutputSchema>;

/**
 * Parse and validate solver output JSON.
 * Throws a typed error on invalid output.
 */
export function validateSolverOutput(raw: string): ValidatedSolverOutput {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    throw new SolverProtocolError(
      'OPTIMIZATION_SOLVER_INVALID_RESPONSE',
      `Solver returned non-JSON output: ${String(e)}`,
    );
  }

  const result = solverOutputSchema.safeParse(parsed);
  if (!result.success) {
    throw new SolverProtocolError(
      'OPTIMIZATION_SOLVER_INVALID_RESPONSE',
      `Solver output failed schema validation: ${result.error.message}`,
    );
  }
  return result.data;
}

// ── Typed solver errors ───────────────────────────────────────────────────────

export type SolverErrorCode =
  | 'OPTIMIZATION_SOLVER_UNAVAILABLE'
  | 'OPTIMIZATION_SOLVER_TIMEOUT'
  | 'OPTIMIZATION_SOLVER_FAILED'
  | 'OPTIMIZATION_SOLVER_INVALID_RESPONSE'
  | 'OPTIMIZATION_MODEL_INVALID';

export class SolverProtocolError extends Error {
  constructor(
    public readonly code: SolverErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'SolverProtocolError';
  }
}
