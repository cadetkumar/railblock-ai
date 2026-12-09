import * as fs from 'fs';
import * as path from 'path';

// Seeded PRNG
let seed = 42;
function mulberry32() {
  let t = seed += 0x6D2B79F5;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}

function randomInt(min: number, max: number) {
  return Math.floor(mulberry32() * (max - min + 1)) + min;
}

function randomItem<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

const stations = ["Kalvara", "Bhimganj", "Nandpur", "Raighat", "Suvali", "Devgaon", "Marghat", "Tunpur", "Kelvad", "Phulwadi", "Sarpur", "Chinchwad Nagar", "Dahisar Road", "Velhe Road", "Khatav Road"];
const zones = [
  { zone: 'Central Railway', division: 'Mumbai' },
  { zone: 'Northern Railway', division: 'Delhi' },
  { zone: 'Southern Railway', division: 'Chennai' },
  { zone: 'Eastern Railway', division: 'Howrah' },
  { zone: 'Western Railway', division: 'Ahmedabad' },
  { zone: 'South Eastern Railway', division: 'Sealdah' },
  { zone: 'Northeast Frontier Railway', division: 'Guwahati' },
  { zone: 'South Central Railway', division: 'Secunderabad' }
];

function getDepartment() {
  const r = mulberry32();
  if (r < 0.4) return 'Engineering';
  if (r < 0.7) return 'TRD';
  return 'S&T';
}

function getSeverity() {
  const r = mulberry32();
  if (r < 0.1) return randomInt(8, 10);
  if (r < 0.35) return randomInt(6, 7);
  if (r < 0.75) return randomInt(3, 5);
  return randomInt(1, 2);
}

const sections: any[] = [];
const assets: any[] = [];
const tasks: any[] = [];
const trains: any[] = [];
const blocks: any[] = [];
const resources: any[] = [];

// 1. Sections (10)
for (let i = 1; i <= 10; i++) {
  const zoneDiv = randomItem(zones);
  const numTracks = randomInt(1, 3);
  const fromStn = randomItem(stations);
  let toStn = randomItem(stations);
  while (toStn === fromStn) toStn = randomItem(stations);
  sections.push({
    sectionId: `SEC-${i.toString().padStart(3, '0')}`,
    sectionName: `${fromStn}-${toStn}`,
    fromStation: fromStn,
    toStation: toStn,
    division: zoneDiv.division,
    zone: zoneDiv.zone,
    distanceKm: randomInt(10, 150),
    numberOfTracks: numTracks,
    electrified: mulberry32() > 0.1,
    active: true
  });
}

// Ensure sectionTracks map
const sectionTracks: Record<string, string[]> = {};
sections.forEach(s => {
  sectionTracks[s.sectionId] = [];
  for (let t = 1; t <= s.numberOfTracks; t++) {
    sectionTracks[s.sectionId].push(`${s.sectionId}-T${t}`);
  }
});

// 2. Assets (120)
for (let i = 1; i <= 120; i++) {
  const section = randomItem(sections);
  const trackId = randomItem(sectionTracks[section.sectionId]);
  const dept = getDepartment();
  let type = '';
  if (dept === 'Engineering') type = randomItem(['Point', 'Track Segment', 'Bridge']);
  else if (dept === 'TRD') type = randomItem(['OHE Mast', 'Isolator', 'Transformer']);
  else type = randomItem(['Signal', 'Point Machine', 'Track Circuit']);

  assets.push({
    assetId: `AST-${i.toString().padStart(4, '0')}`,
    sectionId: section.sectionId,
    department: dept,
    assetType: type,
    assetName: `${type}-${i}`,
    trackId: trackId,
    chainage: randomInt(0, section.distanceKm * 1000),
    criticality: randomInt(1, 10),
    conditionScore: randomInt(40, 100),
    installationDate: new Date(Date.now() - randomInt(100, 3650) * 86400000).toISOString(),
    lastMaintenanceDate: new Date(Date.now() - randomInt(1, 365) * 86400000).toISOString(),
    nextDueDate: new Date(Date.now() + randomInt(-30, 30) * 86400000).toISOString(),
    status: 'OPERATIONAL'
  });
}

// 3. Trains (60)
for (let i = 1; i <= 60; i++) {
  const section = randomItem(sections);
  const trackId = randomItem(sectionTracks[section.sectionId]);
  const baseTime = Date.now() + randomInt(-86400000, 86400000 * 3);
  const duration = randomInt(30, 120) * 60000;
  trains.push({
    trainId: `TRN-${i.toString().padStart(4, '0')}`,
    trainName: `Exp-${i}`,
    trainType: randomItem(['EXPRESS', 'PASSENGER', 'FREIGHT']),
    sectionId: section.sectionId,
    trackId: trackId,
    entryTime: new Date(baseTime).toISOString(),
    exitTime: new Date(baseTime + duration).toISOString(),
    priority: randomItem(['HIGH', 'MEDIUM', 'LOW']),
    isPassenger: mulberry32() > 0.3,
    isFreight: mulberry32() < 0.3
  });
}

// 4. Blocks (75)
for (let i = 1; i <= 75; i++) {
  const section = randomItem(sections);
  const trackId = randomItem(sectionTracks[section.sectionId]);
  const durationMinutes = randomItem([60, 120, 180, 240]);
  const baseTime = Date.now() + randomInt(0, 86400000 * 7);
  blocks.push({
    blockId: `BLK-${i.toString().padStart(4, '0')}`,
    sectionId: section.sectionId,
    trackId: trackId,
    startTime: new Date(baseTime).toISOString(),
    endTime: new Date(baseTime + durationMinutes * 60000).toISOString(),
    durationMinutes: durationMinutes,
    blockType: randomItem(['TRACK', 'POWER', 'COMBINED']),
    powerAvailable: mulberry32() > 0.5,
    available: true,
    status: 'AVAILABLE',
    source: 'SYSTEM'
  });
}

// 5. Resources (25)
for (let i = 1; i <= 25; i++) {
  const section = randomItem(sections);
  resources.push({
    resourceId: `RES-${i.toString().padStart(3, '0')}`,
    department: getDepartment(),
    resourceType: randomItem(['MACHINE', 'CREW', 'EQUIPMENT']),
    resourceName: `Res-${i}`,
    capacity: randomInt(1, 10),
    availableFrom: new Date(Date.now() - 86400000).toISOString(),
    availableUntil: new Date(Date.now() + 86400000 * 30).toISOString(),
    sectionId: section.sectionId,
    status: randomItem(['AVAILABLE', 'AVAILABLE', 'AVAILABLE', 'DEPLOYED'])
  });
}

// 6. Tasks (240)
let taskIdCounter = 1;
function pushTask(taskData: any) {
  tasks.push({
    taskId: `TSK-${taskIdCounter.toString().padStart(4, '0')}`,
    status: 'PENDING',
    ...taskData
  });
  taskIdCounter++;
}

// Positive Scenarios (3 groups)
for (let g = 0; g < 3; g++) {
  const section = sections[g];
  const trackId = sectionTracks[section.sectionId][0];
  const workZoneId = `WZ-${section.sectionId}-A`;
  const blockType = 'TRACK';
  const powerIsolationRequired = true;
  const blockDuration = 240;
  const blockStart = Date.now() + 86400000;
  
  blocks.push({
    blockId: `BLK-POS-${g}`, sectionId: section.sectionId, trackId: trackId,
    startTime: new Date(blockStart).toISOString(), endTime: new Date(blockStart + blockDuration * 60000).toISOString(),
    durationMinutes: blockDuration, blockType: blockType, powerAvailable: !powerIsolationRequired,
    available: true, status: 'AVAILABLE', source: 'SYSTEM'
  });

  const asset1 = assets.find(a => a.sectionId === section.sectionId) || assets[0];
  const asset2 = assets.find(a => a.sectionId === section.sectionId && a.assetId !== asset1.assetId) || assets[1] || asset1;

  pushTask({
    assetId: asset1.assetId, sectionId: section.sectionId, department: asset1.department, taskType: 'Inspection', description: 'Compatible task A', severity: getSeverity(), assetCriticality: asset1.criticality, safetyCritical: true, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 120, requiredBlockType: blockType, powerIsolationRequired: powerIsolationRequired, trackIsolationRequired: true, preferredStartTime: '02:00', preferredEndTime: '04:00', trackId: trackId, chainageStart: 0, chainageEnd: 100, workZoneId: workZoneId
  });
  pushTask({
    assetId: asset2.assetId, sectionId: section.sectionId, department: asset2.department, taskType: 'Repair', description: 'Compatible task B', severity: getSeverity(), assetCriticality: asset2.criticality, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 120, requiredBlockType: blockType, powerIsolationRequired: powerIsolationRequired, trackIsolationRequired: true, preferredStartTime: '02:00', preferredEndTime: '04:00', trackId: trackId, chainageStart: 100, chainageEnd: 200, workZoneId: workZoneId
  });
}

// Negative Scenarios
const secA = sections[3];
const assetA = assets.find(a => a.sectionId === secA.sectionId) || assets[0];
pushTask({ assetId: assetA.assetId, sectionId: secA.sectionId, department: assetA.department, taskType: 'Maint', description: 'Neg A 1', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secA.sectionId}-T1`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secA.sectionId}-A` });
pushTask({ assetId: assetA.assetId, sectionId: secA.sectionId, department: assetA.department, taskType: 'Maint', description: 'Neg A 2', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secA.sectionId}-T1`, chainageStart: 50, chainageEnd: 60, workZoneId: `WZ-${secA.sectionId}-B` });

const secB = sections[4];
secB.numberOfTracks = Math.max(secB.numberOfTracks, 2);
sectionTracks[secB.sectionId] = [`${secB.sectionId}-T1`, `${secB.sectionId}-T2`];
const assetB = assets.find(a => a.sectionId === secB.sectionId) || assets[0];
pushTask({ assetId: assetB.assetId, sectionId: secB.sectionId, department: assetB.department, taskType: 'Maint', description: 'Neg B 1', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secB.sectionId}-T1`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secB.sectionId}-A` });
pushTask({ assetId: assetB.assetId, sectionId: secB.sectionId, department: assetB.department, taskType: 'Maint', description: 'Neg B 2', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secB.sectionId}-T2`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secB.sectionId}-A` });

const secC = sections[5];
const assetC = assets.find(a => a.sectionId === secC.sectionId) || assets[0];
blocks.push({ blockId: `BLK-NEG-C`, sectionId: secC.sectionId, trackId: `${secC.sectionId}-T1`, startTime: new Date().toISOString(), endTime: new Date(Date.now() + 120*60000).toISOString(), durationMinutes: 120, blockType: 'POWER', powerAvailable: true, available: true, status: 'AVAILABLE', source: 'SYSTEM' });
pushTask({ assetId: assetC.assetId, sectionId: secC.sectionId, department: assetC.department, taskType: 'Maint', description: 'Neg C', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'POWER', powerIsolationRequired: true, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secC.sectionId}-T1`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secC.sectionId}-A` });

const secD = sections[6];
const assetD = assets.find(a => a.sectionId === secD.sectionId) || assets[0];
const trainStart = new Date(Date.now() + 86400000);
trainStart.setHours(2,0,0,0);
trains.push({ trainId: `TRN-NEG-D`, trainName: `ConflictExp`, trainType: 'EXPRESS', sectionId: secD.sectionId, trackId: `${secD.sectionId}-T1`, entryTime: trainStart.toISOString(), exitTime: new Date(trainStart.getTime() + 4*3600000).toISOString(), priority: 'HIGH', isPassenger: true, isFreight: false });
blocks.push({ blockId: `BLK-NEG-D`, sectionId: secD.sectionId, trackId: `${secD.sectionId}-T1`, startTime: trainStart.toISOString(), endTime: new Date(trainStart.getTime() + 4*3600000).toISOString(), durationMinutes: 240, blockType: 'TRACK', powerAvailable: true, available: true, status: 'AVAILABLE', source: 'SYSTEM' });
pushTask({ assetId: assetD.assetId, sectionId: secD.sectionId, department: assetD.department, taskType: 'Maint', description: 'Neg D', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '02:00', preferredEndTime: '03:00', trackId: `${secD.sectionId}-T1`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secD.sectionId}-A` });

const secE = sections[7];
const assetE = assets.find(a => a.sectionId === secE.sectionId) || assets[0];
blocks.push({ blockId: `BLK-NEG-E`, sectionId: secE.sectionId, trackId: `${secE.sectionId}-T1`, startTime: new Date().toISOString(), endTime: new Date(Date.now() + 60*60000).toISOString(), durationMinutes: 60, blockType: 'TRACK', powerAvailable: true, available: true, status: 'AVAILABLE', source: 'SYSTEM' });
pushTask({ assetId: assetE.assetId, sectionId: secE.sectionId, department: assetE.department, taskType: 'Maint', description: 'Neg E', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 180, minimumDurationMinutes: 180, maximumDurationMinutes: 240, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secE.sectionId}-T1`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secE.sectionId}-A` });

const secF = sections[8];
const assetF = assets.find(a => a.sectionId === secF.sectionId) || assets[0];
resources.push({ resourceId: `RES-NEG-F`, department: assetF.department, resourceType: 'MACHINE', resourceName: `ConflictRes`, capacity: 1, availableFrom: new Date(Date.now() - 86400000).toISOString(), availableUntil: new Date(Date.now() + 86400000 * 30).toISOString(), sectionId: secF.sectionId, status: 'DEPLOYED' });
pushTask({ assetId: assetF.assetId, sectionId: secF.sectionId, department: assetF.department, taskType: 'Maint', description: 'Neg F', severity: 5, assetCriticality: 5, safetyCritical: false, dueDate: new Date().toISOString(), overdueDays: 0, estimatedDurationMinutes: 60, minimumDurationMinutes: 60, maximumDurationMinutes: 60, requiredBlockType: 'TRACK', powerIsolationRequired: false, trackIsolationRequired: true, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: `${secF.sectionId}-T1`, chainageStart: 0, chainageEnd: 10, workZoneId: `WZ-${secF.sectionId}-A` });

while (tasks.length < 240) {
  const section = randomItem(sections);
  const asset = assets.find(a => a.sectionId === section.sectionId) || assets[0];
  const trackId = randomItem(sectionTracks[section.sectionId]);
  const workZoneId = `WZ-${section.sectionId}-${randomItem(['A', 'B'])}`;
  pushTask({
    assetId: asset.assetId, sectionId: section.sectionId, department: asset.department, taskType: randomItem(['Inspection', 'Repair', 'Replacement']), description: `Random task ${tasks.length + 1}`, severity: getSeverity(), assetCriticality: asset.criticality, safetyCritical: mulberry32() > 0.8, dueDate: new Date(Date.now() + randomInt(-30, 30) * 86400000).toISOString(), overdueDays: 0, estimatedDurationMinutes: randomInt(30, 240), minimumDurationMinutes: randomInt(30, 120), maximumDurationMinutes: randomInt(120, 240), requiredBlockType: randomItem(['TRACK', 'POWER', 'COMBINED']), powerIsolationRequired: mulberry32() > 0.7, trackIsolationRequired: mulberry32() > 0.2, preferredStartTime: '10:00', preferredEndTime: '12:00', trackId: trackId, chainageStart: randomInt(0, section.distanceKm * 500), chainageEnd: randomInt(section.distanceKm * 500, section.distanceKm * 1000), workZoneId: workZoneId
  });
}

// Write to CSV
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function writeCsv(filename: string, headers: string[], data: any[]) {
  const lines = ['# Synthetic prototype data — not live Indian Railways data.', headers.join(',')];
  for (const row of data) {
    const vals = headers.map(h => {
      let val = row[h];
      if (val === undefined || val === null) val = '';
      if (typeof val === 'string' && val.includes(',')) val = `"${val}"`;
      return val;
    });
    lines.push(vals.join(','));
  }
  fs.writeFileSync(path.join(dataDir, filename), lines.join('\n'));
}

writeCsv('sections.csv', ['sectionId','sectionName','fromStation','toStation','division','zone','distanceKm','numberOfTracks','electrified','active'], sections);
writeCsv('assets.csv', ['assetId','sectionId','department','assetType','assetName','trackId','chainage','criticality','conditionScore','installationDate','lastMaintenanceDate','nextDueDate','status'], assets);
writeCsv('maintenance_tasks.csv', ['taskId','assetId','sectionId','department','taskType','description','severity','assetCriticality','safetyCritical','dueDate','overdueDays','estimatedDurationMinutes','minimumDurationMinutes','maximumDurationMinutes','requiredBlockType','powerIsolationRequired','trackIsolationRequired','preferredStartTime','preferredEndTime','trackId','chainageStart','chainageEnd','workZoneId','status'], tasks);
writeCsv('trains.csv', ['trainId','trainName','trainType','sectionId','trackId','entryTime','exitTime','priority','isPassenger','isFreight'], trains);
writeCsv('block_windows.csv', ['blockId','sectionId','trackId','startTime','endTime','durationMinutes','blockType','powerAvailable','available','status','source'], blocks);
writeCsv('resources.csv', ['resourceId','department','resourceType','resourceName','capacity','availableFrom','availableUntil','sectionId','status'], resources);

console.log(`Scripts complete — generated ${sections.length} sections, ${assets.length} assets, ${tasks.length} tasks, ${trains.length} trains, ${blocks.length} blocks, ${resources.length} resources.`);
