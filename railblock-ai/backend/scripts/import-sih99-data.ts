import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../src/config/database.js';
import { Section } from '../src/models/Section.js';
import { Asset } from '../src/models/Asset.js';
import { MaintenanceTask } from '../src/models/MaintenanceTask.js';
import { BlockWindow } from '../src/models/BlockWindow.js';
import { DataImportManifest } from '../src/models/DataImportManifest.js';
import { 
  validateExternalSection, 
  validateExternalMaintenanceTask, 
  validateExternalBlockHistory 
} from '../src/dataImport/validateExternalData.js';
import { 
  normalizeSection, 
  normalizeAsset, 
  normalizeMaintenanceTask, 
  normalizeBlockWindow 
} from '../src/dataImport/normalizeExternalData.js';
import { Department } from '../src/constants/railway.constants.js';

const DATA_DIR = path.join(process.cwd(), 'data', 'external', 'sih_99', 'raw');

async function processCsv<T>(filePath: string, validator: (row: any) => T, normalizer: (row: T) => any): Promise<{ valid: any[], errors: number }> {
  return new Promise((resolve) => {
    const results: any[] = [];
    let errors = 0;
    
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return resolve({ valid: [], errors: 0 });
    }

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => {
        try {
          // Convert string types for numeric columns appropriately
          const rawRow = { ...data };
          for (const key of ['distance_km', 'number_of_tracks', 'severity', 'estimated_duration_hours', 'required_team_size', 'block_duration_hours']) {
            if (rawRow[key]) rawRow[key] = Number(rawRow[key]);
          }
          for (const key of ['electrified', 'power_block_required', 'signal_block_required', 'track_block_required']) {
            if (rawRow[key]) rawRow[key] = (rawRow[key].toLowerCase() === 'true');
          }
          
          const validData = validator(rawRow);
          results.push(normalizer(validData));
        } catch (err) {
          errors++;
        }
      })
      .on('end', () => {
        resolve({ valid: results, errors });
      });
  });
}

async function runImport() {
  console.log('Connecting to database...');
  await connectDB();

  console.log('Clearing existing SIH_99 records...');
  // We identify by source in manifest
  const manifests = await DataImportManifest.find({ source: 'SIH_99_SYNTHETIC' });
  const sectionIds = manifests.filter(m => m.recordType === 'Section').map(m => m.recordId);
  const assetIds = manifests.filter(m => m.recordType === 'Asset').map(m => m.recordId);
  const taskIds = manifests.filter(m => m.recordType === 'Task').map(m => m.recordId);
  const blockIds = manifests.filter(m => m.recordType === 'Block').map(m => m.recordId);

  await Section.deleteMany({ sectionId: { $in: sectionIds } });
  await Asset.deleteMany({ assetId: { $in: assetIds } });
  await MaintenanceTask.deleteMany({ taskId: { $in: taskIds } });
  await BlockWindow.deleteMany({ blockId: { $in: blockIds } });
  await DataImportManifest.deleteMany({ source: 'SIH_99_SYNTHETIC' });

  let totalSections = 0;
  let totalAssets = 0;
  let totalTasks = 0;
  let totalBlocks = 0;
  let totalErrors = 0;

  // 1. Sections
  const secRes = await processCsv(
    path.join(DATA_DIR, 'railway_network.csv'), 
    validateExternalSection, 
    normalizeSection
  );
  if (secRes.valid.length > 0) {
    await Section.insertMany(secRes.valid);
    await DataImportManifest.insertMany(secRes.valid.map(s => ({
      recordId: s.sectionId, recordType: 'Section', source: 'SIH_99_SYNTHETIC'
    })));
  }
  totalSections += secRes.valid.length;
  totalErrors += secRes.errors;

  // 2. Maintenance Tasks & Assets
  const taskFiles = [
    { file: 'engineering_maintenance.csv', dept: 'Engineering' as Department, type: 'Track Segment' },
    { file: 'traction_maintenance.csv', dept: 'TRD' as Department, type: 'OHE Section' },
    { file: 'signalling_maintenance.csv', dept: 'S&T' as Department, type: 'Signal' },
  ];

  for (const tFile of taskFiles) {
    const taskRes = await processCsv(
      path.join(DATA_DIR, tFile.file),
      validateExternalMaintenanceTask,
      (row) => ({
        asset: normalizeAsset(row, tFile.dept, tFile.type),
        task: normalizeMaintenanceTask(row, tFile.dept)
      })
    );

    // Deduplicate assets by assetId
    const assetsMap = new Map();
    for (const item of taskRes.valid) {
      assetsMap.set(item.asset.assetId, item.asset);
    }
    const uniqueAssets = Array.from(assetsMap.values());
    const tasks = taskRes.valid.map(i => i.task);

    if (uniqueAssets.length > 0) {
      await Asset.insertMany(uniqueAssets);
      await DataImportManifest.insertMany(uniqueAssets.map(a => ({
        recordId: a.assetId, recordType: 'Asset', source: 'SIH_99_SYNTHETIC'
      })));
    }
    if (tasks.length > 0) {
      await MaintenanceTask.insertMany(tasks);
      await DataImportManifest.insertMany(tasks.map(t => ({
        recordId: t.taskId, recordType: 'Task', source: 'SIH_99_SYNTHETIC'
      })));
    }

    totalAssets += uniqueAssets.length;
    totalTasks += tasks.length;
    totalErrors += taskRes.errors;
  }

  // 3. Blocks
  const blockRes = await processCsv(
    path.join(DATA_DIR, 'maintenance_block_history.csv'),
    validateExternalBlockHistory,
    (row) => normalizeBlockWindow(row, row.departments_involved)
  );
  if (blockRes.valid.length > 0) {
    await BlockWindow.insertMany(blockRes.valid);
    await DataImportManifest.insertMany(blockRes.valid.map(b => ({
      recordId: b.blockId, recordType: 'Block', source: 'SIH_99_SYNTHETIC'
    })));
  }
  totalBlocks += blockRes.valid.length;
  totalErrors += blockRes.errors;

  console.log('---------------------');
  console.log('SIH_99 Import Summary');
  console.log('---------------------');
  console.log(`Sections: ${totalSections}`);
  console.log(`Assets: ${totalAssets}`);
  console.log(`Tasks: ${totalTasks}`);
  console.log(`Blocks: ${totalBlocks}`);
  console.log(`Rejected rows/Errors: ${totalErrors}`);

  await disconnectDB();
}

runImport().catch(err => {
  console.error('Import failed', err);
  process.exit(1);
});
