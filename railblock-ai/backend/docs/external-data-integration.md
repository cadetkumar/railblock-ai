# SIH 99 Data Schema Mapping

This document maps the external SIH 99 synthetic dataset fields to the canonical RailBlock AI backend schema.

## `engineering_maintenance.csv`, `traction_maintenance.csv`, `signalling_maintenance.csv` -> `MaintenanceTask` + `Asset`

| External field | RailBlock field | Mapping Type | Notes |
|----------------|-----------------|--------------|-------|
| `task_id` | `taskId` | DIRECT_MAP | - |
| `asset_id` | `assetId` | DIRECT_MAP | - |
| `section_id` | `sectionId` | DIRECT_MAP | - |
| `department` | `department` | DERIVED | Derived from filename (Engineering, TRD, S&T) |
| `task_type` | `taskType` | DIRECT_MAP | - |
| `defect_type` | `description` | DIRECT_MAP | - |
| `severity` | `severity` | TRANSFORM | 1 (critical) -> 10, 5 (minor) -> 1 |
| `criticality` | `assetCriticality` | TRANSFORM | CRITICAL->10, HIGH->7, MEDIUM->5, LOW->2 |
| `inspection_date` | `installationDate` (Asset) | OPTIONAL | Mocked for Asset if missing |
| `reported_date` | `createdAt` | IGNORE | Not needed for active operations |
| `due_date` | `dueDate` | DIRECT_MAP | - |
| `estimated_duration_hours` | `estimatedDurationMinutes` | TRANSFORM | `val * 60` |
| `required_team_size` | - | IGNORE | Handled via resources normally |
| `safety_impact` | `safetyCritical` | TRANSFORM | `HIGH` -> `true`, else `false` |
| `status` | `status` | TRANSFORM | `Pending` -> `PENDING` |
| `asset_type` | `assetType` | DIRECT_MAP | - |
| `power_block_required` / `signal_block_required` | `requiredBlockType` | TRANSFORM | Maps to `POWER`, `SIGNAL`, or `TRACK` |

## Calculated / Mocked Fields for RailBlock
| RailBlock field | Source | Description |
|-----------------|--------|-------------|
| `trackId` | MOCKED | Assigned randomly or sequentially |
| `chainageStart` | MOCKED | Assigned randomly |
| `chainageEnd` | DERIVED | `chainageStart + 50` |
| `minimumDurationMinutes` | DERIVED | `estimatedDurationMinutes * 0.8` |
| `maximumDurationMinutes` | DERIVED | `estimatedDurationMinutes * 1.5` |
| `overdueDays` | DERIVED | Computed from `dueDate` and current date |
| `conditionScore` | MOCKED | Assigned randomly 10-100 |

## `railway_network.csv` -> `Section`
| External field | RailBlock field | Mapping Type | Notes |
|----------------|-----------------|--------------|-------|
| `section_id` | `sectionId` | DIRECT_MAP | - |
| `section_name` | `sectionName` | DIRECT_MAP | - |
| `from_station` | `fromStation` | DIRECT_MAP | - |
| `to_station` | `toStation` | DIRECT_MAP | - |
| `division` | `division` | DIRECT_MAP | - |
| `zone` | `zone` | DIRECT_MAP | - |
| `length_km` | `distanceKm` | DIRECT_MAP | - |
| `number_of_tracks`| `numberOfTracks` | DIRECT_MAP | - |
| `electrified` | `electrified` | DIRECT_MAP | - |


## Import Command
Run pm run import:sih99\ to normalize and import the synthetic dataset.

## Supported Dataset Sources
Set \DATA_SOURCE=sih99\ in your environment variables.

## Disclaimer
SIH_99 data is synthetic and is used only for prototype development and evaluation. It must not be represented as historical Indian Railways operational data.
