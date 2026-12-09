import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import type { AiRiskFeatures, AiRiskPrediction } from './aiRisk.types.js';
import { aiRiskBatchResponseSchema, AiProtocolError } from './aiRisk.validator.js';

// If running natively, __dirname is not defined in ES modules by default,
// but since the tsconfig targets CommonJS or ES2022 depending on setup, we'll use a reliable fallback.
// In this repo we usually use __dirname but since it might be CommonJS:
const PYTHON_PATH = process.env.AI_PYTHON_PATH || 'python';
const PREDICT_SCRIPT = process.env.AI_PREDICT_SCRIPT_PATH || 'ai/predict.py';
const TIMEOUT_MS = parseInt(process.env.AI_TIMEOUT_MS || '10000', 10);

export async function invokeAiPrediction(features: AiRiskFeatures[]): Promise<AiRiskPrediction[]> {
  return new Promise((resolve, reject) => {
    // Resolve script path relative to cwd (backend root)
    const scriptPath = path.resolve(process.cwd(), PREDICT_SCRIPT);
    
    const child = spawn(PYTHON_PATH, [scriptPath]);
    
    let stdoutData = '';
    let stderrData = '';
    
    // Set up timeout
    const timeout = setTimeout(() => {
      child.kill('SIGKILL');
      reject(new AiProtocolError('AI_PREDICTION_TIMEOUT', 'Python AI script timed out'));
    }, TIMEOUT_MS);

    child.stdout.on('data', (data) => {
      stdoutData += data.toString();
    });

    child.stderr.on('data', (data) => {
      stderrData += data.toString();
    });

    child.on('error', (err) => {
      clearTimeout(timeout);
      reject(new AiProtocolError('AI_PYTHON_UNAVAILABLE', `Failed to spawn Python: ${err.message}`));
    });

    child.on('close', (code) => {
      clearTimeout(timeout);
      
      if (code !== 0) {
        console.error('[AI Risk] Python stderr:', stderrData);
        return reject(new AiProtocolError('AI_PREDICTION_FAILED', `Python process exited with code ${code}`));
      }

      try {
        const rawJson = JSON.parse(stdoutData);
        if (rawJson.error) {
           return reject(new AiProtocolError('AI_PREDICTION_FAILED', rawJson.error));
        }
        
        const parsed = aiRiskBatchResponseSchema.safeParse(rawJson);
        if (!parsed.success) {
           return reject(new AiProtocolError('AI_INVALID_RESPONSE', `Invalid JSON from Python: ${parsed.error.message}`));
        }
        
        resolve(parsed.data.predictions);
      } catch (err: any) {
        reject(new AiProtocolError('AI_INVALID_RESPONSE', `Failed to parse Python JSON stdout: ${err.message}`));
      }
    });

    // Write input JSON to stdin
    const inputJson = JSON.stringify({ tasks: features });
    child.stdin.write(inputJson);
    child.stdin.end();
  });
}
