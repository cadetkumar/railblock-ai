import sys
import os

with open('src/services/optimization.service.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import_stmt = "import { AiRiskService } from '../ai/aiRisk.service.js';\n"
if 'AiRiskService' not in text:
    text = import_stmt + text

insertion_point = text.find('const opportunities: OptimizationOpportunity[] = [];')
if insertion_point == -1:
    print('Could not find insertion point')
    sys.exit(1)

logic = """
    let aiScores: Record<string, number> | undefined = undefined;
    if (request.aiMode) {
      try {
        const predictions = await AiRiskService.predictBatch(taskDocs.map(t => t.taskId));
        aiScores = {};
        for (const p of predictions) {
          if (p.taskId) {
            aiScores[p.taskId] = p.riskScore;
          }
        }
      } catch (err) {
        console.error('[OptimizationService] Failed to fetch AI predictions:', err);
        // fallback to deterministic
      }
    }

    const opportunities: OptimizationOpportunity[] = [];
"""

text = text[:insertion_point] + logic + text[insertion_point + len('    const opportunities: OptimizationOpportunity[] = [];\n'):]

text = text.replace('const [pr] = await PriorityEngine.computeMany([task.taskId]);', 
                    'const [pr] = await PriorityEngine.computeMany([task.taskId], aiScores);')

with open('src/services/optimization.service.ts', 'w', encoding='utf-8') as f:
    f.write(text)
print("Patched optimization.service.ts")
