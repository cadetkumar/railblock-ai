// src/optimization/solver/solverClient.ts

/**
 * Node.js adapter that spawns the Python OR-Tools solver subprocess.
 *
 * Communication:
 *   stdin  → JSON SolverInput
 *   stdout ← JSON SolverOutput
 *   stderr ← diagnostics (logged server-side, NEVER exposed to API clients)
 *
 * Error handling:
 *   - spawn failure       → SolverProtocolError('OPTIMIZATION_SOLVER_UNAVAILABLE')
 *   - timeout             → SolverProtocolError('OPTIMIZATION_SOLVER_TIMEOUT')
 *   - non-zero exit       → SolverProtocolError('OPTIMIZATION_SOLVER_FAILED')
 *   - invalid JSON/schema → SolverProtocolError('OPTIMIZATION_SOLVER_INVALID_RESPONSE')
 */

import { spawn } from 'child_process';
import path from 'path';
import { validateSolverOutput, SolverProtocolError } from './solver.validator';
import type { SolverInput, SolverOutput } from './solver.types';

// Path to the Python solver script — relative to this file's location in the compiled tree
// This file lives at src/optimization/solver/solverClient.ts
// The solver script is at solver/optimize.py (backend root)
function getSolverScriptPath(): string {
  // __dirname works in CommonJS (tsx/Node.js)
  // From src/optimization/solver/ → go up 3 levels to backend root → solver/optimize.py
  return path.resolve(__dirname, '..', '..', '..', 'solver', 'optimize.py');
}

// Allow override via env var
const PYTHON_PATH = process.env.OPTIMIZER_PYTHON_PATH ?? 'python';

/**
 * Invoke the Python CP-SAT solver with the given input.
 * Returns validated SolverOutput.
 */
export async function invokeSolver(
  solverInput: SolverInput,
): Promise<SolverOutput> {
  const timeLimitMs = (solverInput.timeLimitSeconds + 5) * 1000; // allow 5s overhead

  return new Promise((resolve, reject) => {
    let proc: ReturnType<typeof spawn>;

    try {
      proc = spawn(PYTHON_PATH, [getSolverScriptPath()], {
        stdio: ['pipe', 'pipe', 'pipe'],
        shell: false, // never use shell: true with user-supplied arguments
      });
    } catch (err) {
      return reject(
        new SolverProtocolError(
          'OPTIMIZATION_SOLVER_UNAVAILABLE',
          `Failed to spawn Python solver: ${String(err)}`,
        ),
      );
    }

    let stdout = '';
    let stderr = '';
    let timedOut = false;

    // Enforce hard timeout
    const timer = setTimeout(() => {
      timedOut = true;
      try { proc.kill('SIGKILL'); } catch { /* ignore */ }
      reject(
        new SolverProtocolError(
          'OPTIMIZATION_SOLVER_TIMEOUT',
          `Solver did not respond within ${timeLimitMs}ms`,
        ),
      );
    }, timeLimitMs);

    proc.stdout?.on('data', (chunk: Buffer) => {
      stdout += chunk.toString();
    });

    proc.stderr?.on('data', (chunk: Buffer) => {
      stderr += chunk.toString();
    });

    proc.on('error', (err) => {
      clearTimeout(timer);
      if (!timedOut) {
        reject(
          new SolverProtocolError(
            'OPTIMIZATION_SOLVER_UNAVAILABLE',
            `Solver process error: ${err.message}`,
          ),
        );
      }
    });

    proc.on('close', (code) => {
      clearTimeout(timer);
      if (timedOut) return;

      // Log stderr server-side (never expose to API consumers)
      if (stderr.trim()) {
        console.error('[SOLVER STDERR]', stderr.trim());
      }

      if (code !== 0) {
        return reject(
          new SolverProtocolError(
            'OPTIMIZATION_SOLVER_FAILED',
            `Solver exited with code ${code}. See server logs for details.`,
          ),
        );
      }

      try {
        const validated = validateSolverOutput(stdout.trim());

        // Check for solver-level error field (e.g. bad input)
        if (validated.error) {
          return reject(
            new SolverProtocolError(
              'OPTIMIZATION_SOLVER_FAILED',
              `Solver reported error: ${validated.error}`,
            ),
          );
        }

        if (validated.status === 'MODEL_INVALID') {
          return reject(
            new SolverProtocolError(
              'OPTIMIZATION_MODEL_INVALID',
              'Solver reported MODEL_INVALID — check constraint definitions.',
            ),
          );
        }

        resolve(validated as SolverOutput);
      } catch (err) {
        reject(err);
      }
    });

    // Write input JSON to solver stdin, then close stdin to signal EOF
    const inputJson = JSON.stringify(solverInput);
    proc.stdin?.write(inputJson, 'utf8', () => {
      proc.stdin?.end();
    });
  });
}
