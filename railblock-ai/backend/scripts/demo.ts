import { createApp } from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/database.js';
import request from 'supertest';
import { MaintenanceTask } from '../src/models/MaintenanceTask.js';
import { BlockWindow } from '../src/models/BlockWindow.js';
import { Train } from '../src/models/Train.js';

// Demo identifiers (unique)
const demoBlockId = 'demo-block-1';
const demoTaskIds = {
  feasible: 'demo-task-feasible',
  trainConflict: 'demo-task-train-conflict',
  durationReject: 'demo-task-duration-reject',
  blockTypeReject: 'demo-task-blocktype-reject',
};

async function seedData() {
  // Clean previous demo data if any
  await Promise.all([
    MaintenanceTask.deleteMany({ taskId: { $in: Object.values(demoTaskIds) } }).exec(),
    BlockWindow.deleteOne({ blockId: demoBlockId }).exec(),
    Train.deleteMany({ trainId: { $in: ['demo-train-1'] } }).exec(),
  ]);

  // Create a block window (TRACK, 60 min duration)
  await BlockWindow.create({
    blockId: demoBlockId,
    sectionId: 'sec-demo',
    trackId: 'track-demo',
    startTime: new Date(Date.now() + 60 * 60 * 1000), // +1h
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // +2h
    durationMinutes: 60,
    blockType: 'TRACK',
    powerAvailable: true,
    available: true,
    status: 'AVAILABLE',
    source: 'SYSTEM',
  });

  // 1️⃣ Feasible multi‑department task (Engineering)
  await MaintenanceTask.create({
    taskId: demoTaskIds.feasible,
    assetId: 'asset-demo-1',
    sectionId: 'sec-demo',
    department: 'Engineering',
    taskType: 'Inspection',
    description: 'Feasible task',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 45,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 90,
    requiredBlockType: 'TRACK',
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'track-demo',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wz-demo',
    status: 'PENDING',
  });

  // 2️⃣ Task that will hit a train conflict (same track, overlapping time)
  await MaintenanceTask.create({
    taskId: demoTaskIds.trainConflict,
    assetId: 'asset-demo-2',
    sectionId: 'sec-demo',
    department: 'TRD',
    taskType: 'Repair',
    description: 'Train conflict task',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 45,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 90,
    requiredBlockType: 'TRACK',
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'track-demo',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wz-demo',
    status: 'PENDING',
  });

  // Train that occupies the same track during the block window
  await Train.create({
    trainId: 'demo-train-1',
    trainName: 'Demo Train',
    trainType: 'PASSENGER',
    sectionId: 'sec-demo',
    trackId: 'track-demo',
    entryTime: new Date(Date.now() + 90 * 60 * 1000), // 1.5h after now (inside block)
    exitTime: new Date(Date.now() + 2.5 * 60 * 60 * 1000), // 2.5h after now
    priority: 'HIGH',
    isPassenger: true,
    isFreight: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  // 3️⃣ Task that fails duration check (block too long for task)
  await MaintenanceTask.create({
    taskId: demoTaskIds.durationReject,
    assetId: 'asset-demo-3',
    sectionId: 'sec-demo',
    department: 'S&T',
    taskType: 'Inspection',
    description: 'Duration reject task',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 45,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 40, // shorter than block's 60 min
    requiredBlockType: 'TRACK',
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'track-demo',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wz-demo',
    status: 'PENDING',
  });

  // 4️⃣ Task that fails block‑type check (needs POWER but block is TRACK)
  await MaintenanceTask.create({
    taskId: demoTaskIds.blockTypeReject,
    assetId: 'asset-demo-4',
    sectionId: 'sec-demo',
    department: 'Engineering',
    taskType: 'Repair',
    description: 'Block type reject task',
    severity: 5,
    assetCriticality: 5,
    safetyCritical: false,
    dueDate: new Date(),
    overdueDays: 0,
    estimatedDurationMinutes: 45,
    minimumDurationMinutes: 30,
    maximumDurationMinutes: 90,
    requiredBlockType: 'POWER', // mismatched
    powerIsolationRequired: false,
    trackIsolationRequired: false,
    preferredStartTime: '08:00',
    preferredEndTime: '18:00',
    trackId: 'track-demo',
    chainageStart: 0,
    chainageEnd: 10,
    workZoneId: 'wz-demo',
    status: 'PENDING',
  });
}

async function runDemo() {
  await connectDB();
  await seedData();
  const app = createApp();

  console.log('--- Demo: Risk Engine (paginated) ---');
  const riskRes = await request(app).get('/api/v1/risk/tasks?page=1&limit=10');
  console.log('Status:', riskRes.status);
  console.log('Sample payload:', JSON.stringify(riskRes.body, null, 2).slice(0, 500), '\n...');

  console.log('\n--- Demo: Feasibility Checks ---');
  for (const [key, taskId] of Object.entries(demoTaskIds)) {
    const url = `/api/v1/feasibility/${taskId}/${demoBlockId}`;
    const res = await request(app).get(url);
    console.log(`Task ${taskId} → ${res.body.success ? 'OK' : 'FAIL'} (status ${res.status})`);
    console.log('  feasible:', res.body.data.feasible);
    console.log('  checks:', res.body.data.checks);
  }

  console.log('\n--- Demo: Block‑Opportunity ---');
  const oppRes = await request(app).get(`/api/v1/opportunity/${demoBlockId}`);
  console.log('Status:', oppRes.status);
  console.log('Payload:', JSON.stringify(oppRes.body, null, 2));

  // Clean up demo data
  await Promise.all([
    MaintenanceTask.deleteMany({ taskId: { $in: Object.values(demoTaskIds) } }).exec(),
    BlockWindow.deleteOne({ blockId: demoBlockId }).exec(),
    Train.deleteOne({ trainId: 'demo-train-1' }).exec(),
  ]);
  await disconnectDB();
}

runDemo().catch((err) => {
  console.error('Demo failed:', err);
  process.exit(1);
});
