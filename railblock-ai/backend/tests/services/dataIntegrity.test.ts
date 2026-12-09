import { describe, it, expect, vi } from 'vitest';
import * as taskService from '../../src/services/task.service';
import { Asset } from '../../src/models/Asset';
import { Section } from '../../src/models/Section';
import { MaintenanceTask } from '../../src/models/MaintenanceTask';

vi.mock('../../src/models/Asset');
vi.mock('../../src/models/Section');
vi.mock('../../src/models/MaintenanceTask');

describe('Data Integrity: Task Relationships', () => {
  it('throws relationship error if asset belongs to different section', async () => {
    // Mock task exists check
    vi.mocked(MaintenanceTask.exists).mockResolvedValue(null);
    
    // Mock asset finding (asset belongs to SEC-002)
    vi.mocked(Asset.findOne).mockReturnValue({
      lean: vi.fn().mockResolvedValue({ assetId: 'ASSET-001', sectionId: 'SEC-002' })
    } as any);
    
    // Mock section exists (SEC-001 exists)
    vi.mocked(Section.exists).mockResolvedValue({ _id: 'some-id' } as any);

    const input = {
      taskId: 'TASK-001',
      assetId: 'ASSET-001',
      sectionId: 'SEC-001', // User tries to create task for SEC-001 but asset is in SEC-002
      department: 'Engineering',
      taskType: 'Test',
      description: 'Test',
      severity: 5,
      assetCriticality: 5,
      safetyCritical: false,
      dueDate: new Date(),
      overdueDays: 0,
      estimatedDurationMinutes: 60,
      minimumDurationMinutes: 60,
      maximumDurationMinutes: 60,
      requiredBlockType: 'TRACK',
      powerIsolationRequired: false,
      trackIsolationRequired: true,
      preferredStartTime: '10:00',
      preferredEndTime: '12:00',
      trackId: 'SEC-001-T1',
      chainageStart: 0,
      chainageEnd: 10,
      workZoneId: 'WZ-1',
      status: 'PENDING'
    };

    await expect(taskService.createTask(input as any)).rejects.toThrow(/belongs to section 'SEC-002', not 'SEC-001'/);
  });
});
