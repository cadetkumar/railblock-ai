// src/optimization/solver/healthCheck.ts

/**
 * Lightweight solver availability check.
 * Runs: python -c "import ortools; print(ortools.__version__)"
 * Used to detect missing Python/OR-Tools without crashing the server.
 */

import { spawn } from 'child_process';

const PYTHON_PATH = process.env.OPTIMIZER_PYTHON_PATH ?? 'python';

export interface SolverHealthResult {
  available: boolean;
  version?: string;
  error?: string;
}

export async function checkSolverHealth(): Promise<SolverHealthResult> {
  return new Promise((resolve) => {
    let stdout = '';
    let stderr = '';

    let proc: ReturnType<typeof spawn>;
    try {
      proc = spawn(
        PYTHON_PATH,
        ['-c', 'import ortools; print(ortools.__version__)'],
        { stdio: ['pipe', 'pipe', 'pipe'], shell: false },
      );
    } catch (err) {
      return resolve({
        available: false,
        error: `Cannot spawn Python (${PYTHON_PATH}): ${String(err)}`,
      });
    }

    const timer = setTimeout(() => {
      try { proc.kill(); } catch { /* ignore */ }
      resolve({ available: false, error: 'Health check timed out after 5s' });
    }, 5000);

    proc.stdout?.on('data', (d: Buffer) => { stdout += d.toString(); });
    proc.stderr?.on('data', (d: Buffer) => { stderr += d.toString(); });

    proc.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0) {
        resolve({ available: true, version: stdout.trim() });
      } else {
        resolve({
          available: false,
          error: stderr.trim() || `Python exited with code ${code}`,
        });
      }
    });

    proc.on('error', (err) => {
      clearTimeout(timer);
      resolve({ available: false, error: err.message });
    });

    proc.stdin?.end();
  });
}
