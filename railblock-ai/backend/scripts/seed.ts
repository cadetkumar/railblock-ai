import fs from 'fs';
import path from 'path';
import 'dotenv/config';
import mongoose from 'mongoose';

// Models
import { Section } from '../src/models/Section';
import { Asset } from '../src/models/Asset';
import { MaintenanceTask } from '../src/models/MaintenanceTask';
import { Train } from '../src/models/Train';
import { BlockWindow } from '../src/models/BlockWindow';
import { Resource } from '../src/models/Resource';

const dataDir = path.join(__dirname, '../data');

function parseCsv(filename: string) {
  const content = fs.readFileSync(path.join(dataDir, filename), 'utf8');
  const lines = content.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
  const headers = lines[0].split(',');
  const result: any[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const rowStr = lines[i];
    const rowValues = rowStr.split(','); // simple split, assumes no commas in values (which is fine here)
    const obj: any = {};
    headers.forEach((h, idx) => {
      let val = rowValues[idx];
      if (val === 'true') val = true as any;
      else if (val === 'false') val = false as any;
      else if (!isNaN(Number(val)) && val !== '') val = Number(val) as any;
      else if (typeof val === 'string' && !isNaN(Date.parse(val)) && val.length >= 10 && (val.includes('-') || val.includes('T'))) {
          // crude check for date
          val = new Date(val) as any;
      }
      obj[h] = val;
    });
    result.push(obj);
  }
  return result;
}

async function run() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/railblock';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    const sections = parseCsv('sections.csv');
    const assets = parseCsv('assets.csv');
    const tasks = parseCsv('maintenance_tasks.csv');
    const trains = parseCsv('trains.csv');
    const blocks = parseCsv('block_windows.csv');
    const resources = parseCsv('resources.csv');

    // Validation
    const sectionIds = new Set(sections.map(s => s.sectionId));
    const assetIds = new Set(assets.map(a => a.assetId));
    
    // Check asset.sectionId in sections
    for (const a of assets) if (!sectionIds.has(a.sectionId)) throw new Error(`Asset ${a.assetId} has invalid sectionId ${a.sectionId}`);
    
    // Check task constraints
    for (const t of tasks) {
      if (!assetIds.has(t.assetId)) throw new Error(`Task ${t.taskId} has invalid assetId ${t.assetId}`);
      if (!sectionIds.has(t.sectionId)) throw new Error(`Task ${t.taskId} has invalid sectionId ${t.sectionId}`);
      const asset = assets.find(a => a.assetId === t.assetId);
      if (asset && asset.sectionId !== t.sectionId) throw new Error(`Task ${t.taskId} sectionId does not match its asset's sectionId`);
    }

    // Check train constraints
    for (const t of trains) if (!sectionIds.has(t.sectionId)) throw new Error(`Train ${t.trainId} has invalid sectionId ${t.sectionId}`);
    
    // Check block constraints
    for (const b of blocks) if (!sectionIds.has(b.sectionId)) throw new Error(`Block ${b.blockId} has invalid sectionId ${b.sectionId}`);
    
    // Check resource constraints
    for (const r of resources) if (!sectionIds.has(r.sectionId)) throw new Error(`Resource ${r.resourceId} has invalid sectionId ${r.sectionId}`);

    console.log('Validation passed. Dropping collections...');
    
    await Section.deleteMany({});
    await Asset.deleteMany({});
    await MaintenanceTask.deleteMany({});
    await Train.deleteMany({});
    await BlockWindow.deleteMany({});
    await Resource.deleteMany({});

    console.log('Inserting data...');
    await Section.insertMany(sections);
    await Asset.insertMany(assets);
    await MaintenanceTask.insertMany(tasks);
    await Train.insertMany(trains);
    await BlockWindow.insertMany(blocks);
    await Resource.insertMany(resources);

    console.log('Syncing indexes...');
    await Section.syncIndexes();
    await Asset.syncIndexes();
    await MaintenanceTask.syncIndexes();
    await Train.syncIndexes();
    await BlockWindow.syncIndexes();
    await Resource.syncIndexes();

    const cSections = await Section.countDocuments();
    const cAssets = await Asset.countDocuments();
    const cTasks = await MaintenanceTask.countDocuments();
    const cTrains = await Train.countDocuments();
    const cBlocks = await BlockWindow.countDocuments();
    const cResources = await Resource.countDocuments();

    console.log(`Seeding successful!
Counts:
Sections: ${cSections}
Assets: ${cAssets}
Tasks: ${cTasks}
Trains: ${cTrains}
Blocks: ${cBlocks}
Resources: ${cResources}
`);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

run();
