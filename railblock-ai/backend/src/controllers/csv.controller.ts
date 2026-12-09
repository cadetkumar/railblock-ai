import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import csvParser from 'csv-parser';

const ARTIFACTS_DIR = path.join(__dirname, '../../../sih_99/artifacts/optimization');

const parseCsv = (filePath: string): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const results: any[] = [];
    if (!fs.existsSync(filePath)) {
      resolve([]);
      return;
    }
    fs.createReadStream(filePath)
      .pipe(csvParser())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
};

export const getCsvDashboard = async (req: Request, res: Response) => {
  try {
    const optimalPath = path.join(ARTIFACTS_DIR, 'optimal_schedule.csv');
    const unscheduledPath = path.join(ARTIFACTS_DIR, 'unscheduled_tasks.csv');

    const [scheduledTasks, unscheduledTasks] = await Promise.all([
      parseCsv(optimalPath),
      parseCsv(unscheduledPath)
    ]);

    res.json({
      success: true,
      data: {
        scheduledTasks,
        unscheduledTasks
      }
    });
  } catch (error) {
    console.error('Error reading CSVs:', error);
    res.status(500).json({ success: false, error: { message: 'Failed to read CSV files' } });
  }
};
