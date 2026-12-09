# SIH_99 Data Quality & Planning-Integrity Audit

> **Date:** 2026-09-09
> **Scope:** Imported SIH_99 synthetic dataset (75 sections, 1,000 assets, 10,000 tasks, 2,000 blocks)
> **Purpose:** Identify every field's provenance and determine whether MOCKED or RANDOM values create false scheduling outcomes.

> [!IMPORTANT]
> This dataset is **synthetic prototype data** generated for SIH 2026. It does **NOT** represent real Indian Railways operational data or geography.

---

## 1. Field Provenance Audit

### MaintenanceTask Fields

| Field | Source Type | Current Handling | Used By | Risk |
|-------|-----------|-----------------|---------|------|
| `taskId` | DIRECT_MAP | `ext.task_id` verbatim | All engines (identity key) | None |
| `assetId` | DIRECT_MAP | `ext.asset_id` verbatim | Asset lookup, AI features | None |
| `sectionId` | DIRECT_MAP | `ext.section_id` verbatim | **Feasibility (hard gate)**, Opportunity, CP-SAT overlap detection | None — sourced from external data |
| `department` | DERIVED | From import filename (Engineering/TRD/S&T) | Priority engine, AI features | None |
| `taskType` | DIRECT_MAP | `ext.task_type` verbatim | AI features | None |
| `description` | DIRECT_MAP | `ext.defect_type` verbatim | Display only | None |
| `severity` | TRANSFORMED | `1→10, 2→8, 3→6, 4→4, 5→2` (inverted scale) | Priority engine, AI features | None |
| `assetCriticality` | TRANSFORMED | `CRITICAL→10, HIGH→7, MEDIUM→5, LOW→2` | Priority engine, AI features, CP-SAT objective | None |
| `safetyCritical` | TRANSFORMED | `safety_impact === 'HIGH'` → true, else false | Priority engine, CP-SAT objective | None |
| `dueDate` | DIRECT_MAP | `new Date(ext.due_date)` | Priority engine, AI features | None |
| `overdueDays` | DERIVED | Computed from `dueDate` vs current date | Priority engine, AI features | None |
| `estimatedDurationMinutes` | TRANSFORMED | `ext.estimated_duration_hours * 60` | **CP-SAT capacity constraint**, baseline engine, objective function | None |
| `minimumDurationMinutes` | DERIVED (fixed ratio) | `estimatedDurationMinutes * 0.8` | **Feasibility (hard gate)**: block duration ≥ min | **LOW** — see §2.1 |
| `maximumDurationMinutes` | DERIVED (fixed ratio) | `estimatedDurationMinutes * 1.5` | **Feasibility (hard gate)**: block duration ≤ max | **LOW** — see §2.1 |
| `requiredBlockType` | TRANSFORMED | `power_block_required→POWER`, `signal_block_required→SIGNAL`, else `TRACK` | **Feasibility (hard gate)**: must match block.blockType | **HIGH** — see §2.2 |
| `powerIsolationRequired` | DIRECT_MAP | `!!ext.power_block_required` | **Feasibility (hard gate)**: block.powerAvailable must be true | **MEDIUM** — see §2.3 |
| `trackIsolationRequired` | DIRECT_MAP | `!!ext.track_block_required` | Feasibility — **STUBBED (always PASS)** | None currently |
| `preferredStartTime` | **MOCKED** | Hardcoded `'00:00'` for all 10,000 tasks | Feasibility — **STUBBED (always PASS)** | None currently |
| `preferredEndTime` | **MOCKED** | Hardcoded `'23:59'` for all 10,000 tasks | Feasibility — **STUBBED (always PASS)** | None currently |
| `trackId` | **MOCKED** | Hardcoded `'TRACK-1'` for all 10,000 tasks | **Feasibility (hard gate)**: `task.trackId === block.trackId` | **CRITICAL** — see §2.4 |
| `chainageStart` | **MOCKED** | Hardcoded `0` for all 10,000 tasks | Not used in any scheduling decision | **LOW** — see §2.5 |
| `chainageEnd` | **MOCKED** | Hardcoded `50` for all 10,000 tasks | Not used in any scheduling decision | **LOW** — see §2.5 |
| `workZoneId` | **MOCKED** | Hardcoded `'WZ-1'` for all 10,000 tasks | Feasibility — **STUBBED (always PASS)** | **LOW** — see §2.6 |
| `status` | TRANSFORMED | `Pending→PENDING, Scheduled→SCHEDULED`, etc. | Eligibility filter | None |

### BlockWindow Fields

| Field | Source Type | Current Handling | Used By | Risk |
|-------|-----------|-----------------|---------|------|
| `blockId` | DIRECT_MAP | `ext.block_id` verbatim | All engines (identity key) | None |
| `sectionId` | DIRECT_MAP | `ext.section_id` verbatim | **Feasibility (hard gate)**, overlap detection | None |
| `trackId` | **MOCKED** | Hardcoded `'TRACK-1'` for all 2,000 blocks | **Feasibility (hard gate)**, overlap detection, train conflict query | **CRITICAL** — see §2.4 |
| `startTime` | DIRECT_MAP | `block_date + block_start` | Overlap detection, train conflict | None |
| `endTime` | DERIVED | `startTime + block_duration_hours * 3600000` | Overlap detection, train conflict | None |
| `durationMinutes` | TRANSFORMED | `block_duration_hours * 60` | **Feasibility (hard gate)**, CP-SAT capacity | None |
| `blockType` | **MOCKED** | Hardcoded `'TRACK'` for all 2,000 blocks | **Feasibility (hard gate)**: must match task.requiredBlockType | **CRITICAL** — see §2.2 |
| `powerAvailable` | **MOCKED** | Hardcoded `true` for all 2,000 blocks | **Feasibility (hard gate)**: power isolation check | **MEDIUM** — see §2.3 |
| `available` | **MOCKED** | Hardcoded `true` | Block eligibility filter | None — correct for available blocks |
| `status` | **MOCKED** | Hardcoded `'AVAILABLE'` | Block eligibility filter | None — correct for available blocks |
| `source` | **MOCKED** | Hardcoded `'SYSTEM'` | Display only | None |

### Asset Fields

| Field | Source Type | Current Handling | Used By | Risk |
|-------|-----------|-----------------|---------|------|
| `assetId` | DIRECT_MAP | `ext.asset_id` verbatim | AI features (join key) | None |
| `sectionId` | DIRECT_MAP | `ext.section_id` verbatim | Data integrity | None |
| `department` | DERIVED | From import filename | AI features | None |
| `assetType` | TRANSFORMED | Keyword matching to canonical types | AI features | None |
| `trackId` | **MOCKED** | Hardcoded `'TRACK-1'` | Not used in scheduling | **LOW** |
| `chainage` | **MOCKED** | Hardcoded `0` | Not used in scheduling | **LOW** |
| `conditionScore` | **MOCKED** | Hardcoded `50` for all 1,000 assets | **AI risk prediction** | **MEDIUM** — see §2.7 |
| `installationDate` | DIRECT_MAP/FALLBACK | `ext.inspection_date` or `now()` | AI feature `assetAgeDays` | **LOW** |
| `lastMaintenanceDate` | DIRECT_MAP/FALLBACK | Same as installationDate | AI feature `daysSinceLastMaintenance` | **MEDIUM** — see §2.8 |

### Section Fields

| Field | Source Type | Current Handling | Used By | Risk |
|-------|-----------|-----------------|---------|------|
| `sectionId` | DIRECT_MAP | `ext.section_id` verbatim | Everywhere | None |
| `sectionName` | DIRECT_MAP | `ext.section_name` verbatim | Display | None |
| `fromStation` | DIRECT_MAP | `ext.source_station` | Display | None |
| `toStation` | DIRECT_MAP | `ext.destination_station` | Display | None |
| `division` | **MOCKED** (fallback) | `ext.division || 'Mumbai'` — SIH_99 has no division column | Display | None |
| `zone` | **MOCKED** (fallback) | `ext.zone || 'Central Railway'` — SIH_99 has no zone column | Display | None |
| `distanceKm` | DIRECT_MAP | `ext.distance_km` | Display / potential future use | None |
| `numberOfTracks` | DIRECT_MAP | `ext.number_of_tracks` (1-4) | **Should drive trackId assignment** | **CRITICAL** — see §2.4 |
| `electrified` | DIRECT_MAP | `ext.electrified` | Display / potential future use | None |

---

## 2. Risk Analysis

### §2.1 Fixed-Ratio Duration Bounds — LOW RISK

**Field:** `minimumDurationMinutes`, `maximumDurationMinutes`
**Source:** Derived as 0.8× and 1.5× of `estimatedDurationMinutes`
**Used by:** Feasibility `checkDuration` — block.durationMinutes must be within [min, max]
**Risk:** The 0.8/1.5 ratios are reasonable synthetic defaults. They create a wide acceptable window (e.g., a 2-hour task accepts blocks from 96 to 180 minutes). This does not create systematic false incompatibility.
**Recommended handling:** Acceptable for prototype. Document as synthetic ratio.

### §2.2 Hardcoded Block Type — CRITICAL RISK

**Field:** `blockType` on BlockWindow (hardcoded to `'TRACK'`)
**Source:** MOCKED — the SIH_99 `maintenance_block_history.csv` has no `block_type` column
**Used by:** Feasibility `checkBlockType` — `task.requiredBlockType === block.blockType`
**Risk:** **Creates systematic FALSE INCOMPATIBILITY.** Of the 10,000 tasks:
- Engineering tasks: `requiredBlockType = 'TRACK'` → compatible ✓
- TRD tasks: `requiredBlockType = 'POWER'` → **always fails** against `blockType = 'TRACK'` ✗
- S&T tasks: `requiredBlockType = 'SIGNAL'` → **always fails** against `blockType = 'TRACK'` ✗

This means ~6,700 TRD and S&T tasks are **silently excluded** from all scheduling by the feasibility gate. The optimizer never sees them. The cross-department opportunity detection — a key feature of the system — is broken for these tasks.

Meanwhile, the SIH_99 block history explicitly records cross-department blocks (1,149 out of 2,000 blocks involve multiple departments).

**Recommended handling:** Derive `blockType` from `departments_involved`:
- Engineering only → `TRACK`
- Traction only → `POWER`
- Signalling only → `SIGNAL`
- Multiple departments → `COMBINED`

### §2.3 Hardcoded Power Availability — MEDIUM RISK

**Field:** `powerAvailable` on BlockWindow (hardcoded to `true`)
**Source:** MOCKED
**Used by:** Feasibility `checkPowerIsolation` — if task needs power isolation, block must have `powerAvailable === true`
**Risk:** Creates **false compatibility** — all TRD tasks that require power isolation will always pass the power check, even on blocks where power should NOT be available during maintenance. In a real scenario, a TRACK-type block for engineering work would typically have power OFF (not available), which is the opposite of what TRD needs.
**Recommended handling:** Set `powerAvailable = false` for TRACK-only blocks (engineering work requires power off). Set `true` for POWER and COMBINED blocks.

### §2.4 Hardcoded trackId — CRITICAL RISK

**Field:** `trackId` on MaintenanceTask, BlockWindow, and Asset (all hardcoded to `'TRACK-1'`)
**Source:** MOCKED
**Used by:** Feasibility `checkTrack` — `task.trackId === block.trackId` (hard gate). Also used in CP-SAT overlap detection (`model.ts` line 103) and train conflict queries.
**Risk:** **Creates systematic FALSE COMPATIBILITY.** Because every task and every block has `trackId = 'TRACK-1'`:
1. **Every task appears compatible with every block on the same section** — even though the section may have 2-4 tracks and the task and block may actually be on different tracks.
2. **All 2,000 blocks on the same section appear to overlap** (if their time windows overlap), since they all share the same trackId. This makes the CP-SAT overlap constraint overly restrictive — it prevents scheduling blocks that should be schedulable simultaneously on different tracks.
3. The SIH_99 `railway_network.csv` provides `number_of_tracks` (1-4) per section. This data is imported into `Section.numberOfTracks` but never used to assign track IDs.

**Recommended handling:** Create a deterministic spatial mapping that assigns track IDs based on `section.numberOfTracks`, `department`, and `asset_id`. See §3.

### §2.5 Hardcoded Chainage — LOW RISK (currently)

**Field:** `chainageStart` (hardcoded `0`), `chainageEnd` (hardcoded `50`)
**Source:** MOCKED
**Used by:** **Not referenced in any scheduling decision.** Not in feasibility, not in CP-SAT, not in Safety Shield.
**Risk:** Currently zero scheduling impact. However, the values are unrealistic — every task claims to span exactly 0-50 regardless of section length (sections range from 3.8 to 86.5 km). If chainage-based proximity checks are added in future, this will create false results.
**Recommended handling:** Derive deterministically from section distanceKm and asset_id. See §3.

### §2.6 Hardcoded workZoneId — LOW RISK (currently)

**Field:** `workZoneId` (hardcoded `'WZ-1'`)
**Source:** MOCKED
**Used by:** Feasibility `checkWorkZone` — **STUBBED (always PASS)**. Carried in data but never enforced.
**Risk:** Currently zero scheduling impact. If the work zone check is activated, all 10,000 tasks will appear to be in the same zone, creating false compatibility.
**Recommended handling:** Derive from section and chainage. See §3.

### §2.7 Hardcoded conditionScore — MEDIUM RISK

**Field:** `conditionScore` on Asset (hardcoded `50`)
**Source:** MOCKED
**Used by:** AI risk prediction — `conditionScore` is a feature in the RandomForest model.
**Risk:** All 1,000 imported assets have identical condition scores (50 out of 100). This removes `conditionScore` as a discriminating feature for AI predictions on imported data — the model will produce similar risk scores regardless of actual asset condition. The risk prediction pipeline still functions, but its outputs are less meaningful for SIH_99 data.
**Recommended handling:** Derive deterministically from severity and criticality: worse severity/criticality → lower condition score.

### §2.8 Backdated lastMaintenanceDate — MEDIUM RISK

**Field:** `lastMaintenanceDate` on Asset (set to `inspection_date` or `now()`)
**Source:** MOCKED/FALLBACK
**Used by:** AI feature `daysSinceLastMaintenance`
**Risk:** Using `inspection_date` as `lastMaintenanceDate` conflates inspection with maintenance. For assets without `inspection_date`, using `now()` makes `daysSinceLastMaintenance = 0`, which biases the AI model to predict low risk regardless of actual conditions.
**Recommended handling:** Derive from `reported_date` minus a synthetic offset based on `failure_history` patterns.

---

## 3. Cross-Department Scheduling Validity

### The Problem

With `trackId = 'TRACK-1'` for everything and `blockType = 'TRACK'` for all blocks:

1. **Engineering tasks** (TRACK) can schedule into blocks → ✓
2. **TRD tasks** (POWER) can never schedule → ✗ (blockType mismatch)
3. **S&T tasks** (SIGNAL) can never schedule → ✗ (blockType mismatch)
4. When Engineering tasks DO schedule, they all appear on the same track → false overlap constraints
5. Cross-department opportunity detection is broken — the system's distinguishing feature

### Can randomly assigned trackId create invalid cross-department opportunities?

**Yes.** If we simply randomize trackId (e.g., randomly pick from TRACK-1, TRACK-2, TRACK-3):
- An Engineering task on TRACK-2 and a TRD task on TRACK-1 in the same section would be treated as requiring **separate** blocks, when in reality they may need to share the same block for efficiency.
- Conversely, an Engineering task and an S&T task randomly assigned to the same track would appear schedulable together, even though their isolation requirements may conflict.

### Deterministic Spatial Mapping Required

The fix must create a **deterministic** mapping that:
- Assigns track IDs based on `section.numberOfTracks` and department/asset conventions
- Places assets at realistic chainage positions within their section
- Groups nearby assets into work zones
- Ensures cross-department tasks on the same section CAN share blocks when appropriate
- Ensures block types match the departments they serve

See the implementation in `src/dataImport/spatialMapping.ts`.

---

## 4. Summary of Required Fixes

| Issue | Severity | Fix |
|-------|---------|-----|
| All blocks have `blockType = 'TRACK'` | CRITICAL | Derive from `departments_involved` column |
| All tasks/blocks have `trackId = 'TRACK-1'` | CRITICAL | Deterministic mapping from section/asset/department |
| All blocks have `powerAvailable = true` | MEDIUM | Derive from block type |
| All assets have `conditionScore = 50` | MEDIUM | Derive from severity/criticality |
| All tasks have `chainageStart = 0, chainageEnd = 50` | LOW | Derive from section distance and asset hash |
| All tasks have `workZoneId = 'WZ-1'` | LOW | Derive from section and chainage zone |
| All assets have `lastMaintenanceDate = inspection_date` | MEDIUM | Derive with synthetic offset |
| All tasks have `preferredStartTime = '00:00'` | LOW | Currently no scheduling impact (stubbed) |

> [!CAUTION]
> The CRITICAL issues (#1 and #2) mean that the current imported dataset cannot demonstrate the system's core cross-department scheduling capability. TRD and S&T tasks are systematically excluded from optimization, and track-level conflict detection is non-functional.
