#!/usr/bin/env python3
"""
RailBlock AI — Database Seed Script

Synthetic prototype data — not live Indian Railways data.

Usage:
    python scripts/seed_database.py [--seed SEED]
"""

import sys
import os
import argparse
import csv
import random
from datetime import datetime, date, time, timedelta
from pathlib import Path

# Add backend/ to path so we can import app.*
BACKEND_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BACKEND_DIR))

try:
    from sqlalchemy.orm import Session
    from app.db.base import Base
    from app.db.database import engine, SessionLocal
    from app.models import Section, Asset, MaintenanceTask, Train, BlockWindow, Resource
except ImportError:
    print("Warning: Could not import application models. Make sure you are in the correct environment and app/ module exists.", file=sys.stderr)
    sys.exit(1)

DATA_DIR = BACKEND_DIR / "data"

# Fixed date ranges
INSTALL_START = date(2005, 1, 1)
INSTALL_END = date(2020, 12, 31)
MAINT_START = date(2024, 1, 1)
MAINT_END = date(2026, 6, 30)
NEXT_DUE_START = date(2026, 9, 1)
NEXT_DUE_END = date(2027, 6, 30)
TASK_DUE_START = date(2026, 9, 15)
TASK_DUE_END = date(2027, 3, 31)

def random_date(start, end):
    return start + timedelta(days=random.randint(0, (end - start).days))

def random_datetime(start, end):
    return start + timedelta(seconds=random.randint(0, int((end - start).total_seconds())))

def parse_args():
    parser = argparse.ArgumentParser(description="Seed RailBlock AI database")
    parser.add_argument("--seed", type=int, default=42, help="Random seed (default: 42)")
    return parser.parse_args()

def create_tables():
    Base.metadata.create_all(bind=engine)

def clear_data(session: Session):
    session.query(MaintenanceTask).delete()
    session.query(Train).delete()
    session.query(BlockWindow).delete()
    session.query(Resource).delete()
    session.query(Asset).delete()
    session.query(Section).delete()
    session.commit()

def generate_sections(session: Session):
    sections_data = [
        ("SEC-AB", "Anvaya Jn - Bharati Jn", "Anvaya Junction", "Bharati Junction", 18.4, 2, True),
        ("SEC-BC", "Bharati Jn - Chandpur", "Bharati Junction", "Chandpur", 12.7, 2, True),
        ("SEC-CD", "Chandpur - Devnagar Jn", "Chandpur", "Devnagar Junction", 22.1, 2, True),
        ("SEC-DE", "Devnagar Jn - Eklavya", "Devnagar Junction", "Eklavya", 15.3, 1, True),
        ("SEC-EF", "Eklavya - Fatehpur Road", "Eklavya", "Fatehpur Road", 28.6, 2, True),
        ("SEC-FG", "Fatehpur Road - Garuda Jn", "Fatehpur Road", "Garuda Junction", 19.2, 2, True),
        ("SEC-GH", "Garuda Jn - Harispur", "Garuda Junction", "Harispur", 14.8, 1, True),
        ("SEC-HI", "Harispur - Indira Nagar", "Harispur", "Indira Nagar", 31.4, 2, True),
        ("SEC-IJ", "Indira Nagar - Jayantpur", "Indira Nagar", "Jayantpur", 16.9, 2, False),
        ("SEC-JK", "Jayantpur - Kiran Road", "Jayantpur", "Kiran Road", 23.5, 2, True)
    ]
    
    sections = []
    for sid, name, f_stn, t_stn, dist, tracks, elec in sections_data:
        sec = Section(
            section_id=sid, section_name=name, from_station=f_stn, to_station=t_stn,
            division="Vidyanagar Division", zone="Western Demo Zone", distance_km=dist,
            number_of_tracks=tracks, electrified=elec, active=True
        )
        sections.append(sec)
        session.add(sec)
    session.commit()
    return sections

def get_status(choices, weights):
    return random.choices(choices, weights=weights, k=1)[0]

def get_condition_and_criticality():
    tier = random.choices(["critical", "high", "medium", "low"], weights=[10, 25, 40, 25], k=1)[0]
    if tier == "critical":
        return random.randint(9, 10), random.uniform(0, 40)
    elif tier == "high":
        return random.randint(7, 8), random.uniform(40, 60)
    elif tier == "medium":
        return random.randint(4, 6), random.uniform(60, 80)
    else:
        return random.randint(1, 3), random.uniform(80, 100)

def generate_assets(session: Session, sections):
    eng_types = ["Track Segment", "Rail Joint", "Point Machine", "Bridge", "Level Crossing", "Culvert", "Retaining Wall"]
    trd_types = ["OHE Mast", "OHE Section", "Isolator", "Traction Transformer", "Catenary Equipment", "Booster Transformer"]
    snt_types = ["Signal", "Point Machine", "Axle Counter", "Track Circuit", "Interlocking Equipment", "BPAC Panel"]

    assets = []
    
    def make_asset(a_id, dept, a_type, sec):
        track = "T1" if sec.number_of_tracks == 1 else random.choice(["T1", "T2"])
        chainage = random.uniform(0, sec.distance_km)
        crit, cond = get_condition_and_criticality()
        status = get_status(["OPERATIONAL", "DEGRADED", "FAILED", "UNDER_MAINTENANCE", "DECOMMISSIONED"], [70, 15, 5, 8, 2])
        inst_date = random_date(INSTALL_START, INSTALL_END)
        last_maint = random_date(MAINT_START, MAINT_END) if status != "FAILED" else None
        
        return Asset(
            asset_id=a_id, section_id=sec.section_id, department=dept,
            asset_type=a_type, asset_name=f"{a_type} {a_id[-3:]}",
            track_id=track, chainage=round(chainage, 2),
            criticality=crit, condition_score=round(cond, 1),
            installation_date=inst_date, last_maintenance_date=last_maint,
            next_due_date=random_date(NEXT_DUE_START, NEXT_DUE_END), status=status
        )

    # Base 120 Assets
    for i in range(1, 49):
        sec = random.choice(sections)
        assets.append(make_asset(f"ENG-ASSET-{i:03d}", "Engineering", random.choice(eng_types), sec))
    for i in range(1, 37):
        sec = random.choice(sections)
        assets.append(make_asset(f"TRD-ASSET-{i:03d}", "TRD", random.choice(trd_types), sec))
    for i in range(1, 37):
        sec = random.choice(sections)
        assets.append(make_asset(f"SNT-ASSET-{i:03d}", "S&T", random.choice(snt_types), sec))

    # Opp Group 1 (COMBINABLE) SEC-AB T1
    sec_ab = next(s for s in sections if s.section_id == "SEC-AB")
    assets[0].section_id = "SEC-AB" # Force ENG-ASSET-001 to SEC-AB
    assets[0].track_id = "T1"
    
    assets.append(Asset(
        asset_id="TRD-ASSET-OPP-001", section_id="SEC-AB", department="TRD",
        asset_type="OHE Mast", asset_name="OHE Mast OPP-001", track_id="T1", chainage=10.2,
        criticality=8, condition_score=45.0, installation_date=date(2015,1,1),
        last_maintenance_date=date(2025,1,1), next_due_date=date(2026,11,1), status="DEGRADED"
    ))
    
    assets.append(Asset(
        asset_id="SNT-ASSET-OPP-001", section_id="SEC-AB", department="S&T",
        asset_type="Signal", asset_name="Signal OPP-001", track_id="T1", chainage=10.3,
        criticality=7, condition_score=55.0, installation_date=date(2015,1,1),
        last_maintenance_date=date(2025,1,1), next_due_date=date(2026,11,1), status="DEGRADED"
    ))

    # Opp Group 2 (TRAIN CONFLICT) SEC-CD T1
    assets.append(Asset(
        asset_id="ENG-ASSET-NEG-001", section_id="SEC-CD", department="Engineering",
        asset_type="Track Segment", asset_name="Track Segment NEG-001", track_id="T1", chainage=45.0,
        criticality=7, condition_score=50.0, installation_date=date(2018,1,1),
        last_maintenance_date=date(2025,1,1), next_due_date=date(2026,10,20), status="OPERATIONAL"
    ))

    # Opp Group 3 (DURATION INSUFFICIENT) SEC-EF T1
    for i in range(2, 5):
        assets.append(Asset(
            asset_id=f"ENG-ASSET-NEG-00{i}", section_id="SEC-EF", department="Engineering",
            asset_type="Track Segment", asset_name=f"Track Segment NEG-00{i}", track_id="T1", chainage=15.0,
            criticality=7, condition_score=50.0, installation_date=date(2018,1,1),
            last_maintenance_date=date(2025,1,1), next_due_date=date(2026,10,20), status="OPERATIONAL"
        ))

    # Opp Group 4 (RESOURCE UNAVAILABLE) SEC-GH T1
    for i in range(1, 3):
        assets.append(Asset(
            asset_id=f"SNT-ASSET-NEG-00{i}", section_id="SEC-GH", department="S&T",
            asset_type="Signal", asset_name=f"Signal NEG-00{i}", track_id="T1", chainage=5.0,
            criticality=7, condition_score=50.0, installation_date=date(2018,1,1),
            last_maintenance_date=date(2025,1,1), next_due_date=date(2026,10,20), status="OPERATIONAL"
        ))

    for a in assets:
        session.add(a)
    session.commit()
    return assets

def get_severity():
    tier = random.choices(["critical", "high", "medium", "low"], weights=[10, 25, 40, 25], k=1)[0]
    if tier == "critical": return random.randint(9, 10)
    elif tier == "high": return random.randint(7, 8)
    elif tier == "medium": return random.randint(4, 6)
    else: return random.randint(1, 3)

def generate_tasks(session: Session, assets):
    eng_tasks = ["Track Inspection", "Rail Grinding", "Sleeper Replacement", "Ballast Cleaning", "Joint Welding", "Bridge Inspection", "Level Crossing Maintenance", "Culvert Inspection"]
    trd_tasks = ["OHE Mast Inspection", "OHE Wire Replacement", "Isolator Testing", "Transformer Maintenance", "Section Insulator Inspection", "Catenary Adjustment", "Earthing Check"]
    snt_tasks = ["Signal Testing", "Point Machine Maintenance", "Axle Counter Testing", "Track Circuit Testing", "Interlocking Verification", "Cable Inspection", "BPAC Maintenance"]

    tasks = []
    
    def make_task(t_id, dept, t_type, asset):
        sev = get_severity()
        overdue = random.randint(1, 60) if random.random() < 0.2 else 0
        
        dur_cat = random.choice(["short", "medium", "long", "vlong"])
        if dur_cat == "short": min_d, est_d, max_d = 30, 45, 60
        elif dur_cat == "medium": min_d, est_d, max_d = 60, 90, 120
        elif dur_cat == "long": min_d, est_d, max_d = 120, 180, 240
        else: min_d, est_d, max_d = 180, 240, 300
            
        req_block = random.choice(["TRACK", "POWER", "SIGNAL", "COMBINED", "NONE"])
        status = get_status(["PENDING", "SCHEDULED", "IN_PROGRESS", "COMPLETED", "DEFERRED", "CANCELLED"], [60, 15, 5, 10, 7, 3])
        pref_start = time(1, 0) if random.random() < 0.7 else None
        pref_end = time(5, 0) if pref_start else None
        
        wz_id = f"WZ-{asset.section_id[-2:]}-{random.randint(1, 20):03d}"
        
        return MaintenanceTask(
            task_id=t_id, asset_id=asset.asset_id, section_id=asset.section_id,
            department=dept, task_type=t_type, description=f"Routine {t_type}",
            severity=sev, asset_criticality=asset.criticality, safety_critical=random.choice([True, False]),
            due_date=random_date(TASK_DUE_START, TASK_DUE_END), overdue_days=overdue,
            estimated_duration_minutes=est_d, minimum_duration_minutes=min_d, maximum_duration_minutes=max_d,
            required_block_type=req_block, power_isolation_required=random.choice([True, False]),
            track_isolation_required=random.choice([True, False]),
            preferred_start_time=pref_start, preferred_end_time=pref_end, status=status,
            track_id=asset.track_id, chainage_start=asset.chainage, chainage_end=asset.chainage + 0.5,
            work_zone_id=wz_id
        )

    eng_assets = [a for a in assets if a.department == "Engineering" and "NEG" not in a.asset_id and "OPP" not in a.asset_id]
    trd_assets = [a for a in assets if a.department == "TRD" and "NEG" not in a.asset_id and "OPP" not in a.asset_id]
    snt_assets = [a for a in assets if a.department == "S&T" and "NEG" not in a.asset_id and "OPP" not in a.asset_id]

    # Base tasks
    for i in range(1, 97):
        tasks.append(make_task(f"ENG-TASK-{i:03d}", "Engineering", random.choice(eng_tasks), random.choice(eng_assets)))
    for i in range(1, 73):
        tasks.append(make_task(f"TRD-TASK-{i:03d}", "TRD", random.choice(trd_tasks), random.choice(trd_assets)))
    for i in range(1, 73):
        tasks.append(make_task(f"SNT-TASK-{i:03d}", "S&T", random.choice(snt_tasks), random.choice(snt_assets)))

    # Opp Group 1
    tasks.append(MaintenanceTask(
        task_id="ENG-OPP-001", asset_id=eng_assets[0].asset_id, section_id="SEC-AB", department="Engineering",
        task_type="Track Inspection", description="Urgent track inspection at chainage 10.0-10.5 km",
        severity=7, asset_criticality=eng_assets[0].criticality, safety_critical=True,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=45, minimum_duration_minutes=30, maximum_duration_minutes=60,
        required_block_type="COMBINED", power_isolation_required=False, track_isolation_required=True,
        preferred_start_time=time(1, 0), preferred_end_time=time(5, 0), status="PENDING", track_id="T1",
        chainage_start=10.0, chainage_end=10.5, work_zone_id="WZ-AB-010"
    ))
    tasks.append(MaintenanceTask(
        task_id="TRD-OPP-001", asset_id="TRD-ASSET-OPP-001", section_id="SEC-AB", department="TRD",
        task_type="OHE Mast Inspection", description="OHE mast degradation requires urgent inspection at 10.1-10.4 km",
        severity=8, asset_criticality=8, safety_critical=True,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=60, minimum_duration_minutes=45, maximum_duration_minutes=90,
        required_block_type="COMBINED", power_isolation_required=True, track_isolation_required=False,
        preferred_start_time=time(1, 0), preferred_end_time=time(5, 0), status="PENDING", track_id="T1",
        chainage_start=10.1, chainage_end=10.4, work_zone_id="WZ-AB-010"
    ))
    tasks.append(MaintenanceTask(
        task_id="SNT-OPP-001", asset_id="SNT-ASSET-OPP-001", section_id="SEC-AB", department="S&T",
        task_type="Signal Testing", description="Signal testing required at 10.2-10.5 km",
        severity=7, asset_criticality=7, safety_critical=True,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=30, minimum_duration_minutes=20, maximum_duration_minutes=45,
        required_block_type="COMBINED", power_isolation_required=False, track_isolation_required=False,
        preferred_start_time=time(1, 0), preferred_end_time=time(5, 0), status="PENDING", track_id="T1",
        chainage_start=10.2, chainage_end=10.5, work_zone_id="WZ-AB-010"
    ))

    # Opp Group 2
    tasks.append(MaintenanceTask(
        task_id="ENG-NEG-001", asset_id="ENG-ASSET-NEG-001", section_id="SEC-CD", department="Engineering",
        task_type="Rail Grinding", description="Rail grinding required - conflicts with Vidyanagar Express",
        severity=6, asset_criticality=7, safety_critical=False,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=90, minimum_duration_minutes=60, maximum_duration_minutes=120,
        required_block_type="TRACK", power_isolation_required=False, track_isolation_required=True,
        preferred_start_time=None, preferred_end_time=None, status="PENDING", track_id="T1",
        chainage_start=44.5, chainage_end=46.0, work_zone_id="WZ-CD-015"
    ))

    # Opp Group 3
    tasks.append(MaintenanceTask(
        task_id="ENG-NEG-002", asset_id="ENG-ASSET-NEG-002", section_id="SEC-EF", department="Engineering",
        task_type="Track Inspection", description="Track Inspection",
        severity=5, asset_criticality=7, safety_critical=False,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=70, minimum_duration_minutes=60, maximum_duration_minutes=90,
        required_block_type="TRACK", power_isolation_required=False, track_isolation_required=True,
        preferred_start_time=None, preferred_end_time=None, status="PENDING", track_id="T1",
        chainage_start=15.0, chainage_end=15.5, work_zone_id="WZ-EF-005"
    ))
    tasks.append(MaintenanceTask(
        task_id="ENG-NEG-003", asset_id="ENG-ASSET-NEG-003", section_id="SEC-EF", department="Engineering",
        task_type="Sleeper Replacement", description="Sleeper Replacement",
        severity=5, asset_criticality=7, safety_critical=False,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=70, minimum_duration_minutes=60, maximum_duration_minutes=90,
        required_block_type="TRACK", power_isolation_required=False, track_isolation_required=True,
        preferred_start_time=None, preferred_end_time=None, status="PENDING", track_id="T1",
        chainage_start=15.0, chainage_end=15.5, work_zone_id="WZ-EF-005"
    ))
    tasks.append(MaintenanceTask(
        task_id="ENG-NEG-004", asset_id="ENG-ASSET-NEG-004", section_id="SEC-EF", department="Engineering",
        task_type="Ballast Cleaning", description="Ballast Cleaning",
        severity=5, asset_criticality=7, safety_critical=False,
        due_date=date(2026, 10, 15), overdue_days=0, estimated_duration_minutes=60, minimum_duration_minutes=45, maximum_duration_minutes=75,
        required_block_type="TRACK", power_isolation_required=False, track_isolation_required=True,
        preferred_start_time=None, preferred_end_time=None, status="PENDING", track_id="T1",
        chainage_start=15.0, chainage_end=15.5, work_zone_id="WZ-EF-005"
    ))

    # Opp Group 4
    tasks.append(MaintenanceTask(
        task_id="SNT-NEG-001", asset_id="SNT-ASSET-NEG-001", section_id="SEC-GH", department="S&T",
        task_type="Signal Testing", description="Signal Testing requires team",
        severity=5, asset_criticality=7, safety_critical=False,
        due_date=date(2026, 10, 16), overdue_days=0, estimated_duration_minutes=60, minimum_duration_minutes=45, maximum_duration_minutes=75,
        required_block_type="SIGNAL", power_isolation_required=False, track_isolation_required=False,
        preferred_start_time=None, preferred_end_time=None, status="PENDING", track_id="T1",
        chainage_start=5.0, chainage_end=5.5, work_zone_id="WZ-GH-003"
    ))
    tasks.append(MaintenanceTask(
        task_id="SNT-NEG-002", asset_id="SNT-ASSET-NEG-002", section_id="SEC-GH", department="S&T",
        task_type="Axle Counter Testing", description="Axle Counter Testing requires team",
        severity=5, asset_criticality=7, safety_critical=False,
        due_date=date(2026, 10, 16), overdue_days=0, estimated_duration_minutes=45, minimum_duration_minutes=30, maximum_duration_minutes=60,
        required_block_type="SIGNAL", power_isolation_required=False, track_isolation_required=False,
        preferred_start_time=None, preferred_end_time=None, status="PENDING", track_id="T1",
        chainage_start=5.0, chainage_end=5.5, work_zone_id="WZ-GH-003"
    ))

    for t in tasks:
        session.add(t)
    session.commit()
    return tasks

def generate_trains(session: Session, sections):
    trains = []
    t_start = datetime(2026, 10, 14, 0, 0, 0)
    t_end = datetime(2026, 10, 20, 23, 59, 59)
    
    cities = ["Vidyanagar", "Bharati", "Chandpur", "Devnagar", "Eklavya", "Fatehpur", "Garuda", "Harispur", "Indira", "Jayantpur"]
    adjectives = ["Fast", "Superfast", "Intercity", "Local", "Special", "Mains"]
    types = ["EXPRESS", "MAIL", "PASSENGER", "FREIGHT", "MEMU", "DEMU", "OTHER"]
    
    t_id_counter = 1
    for _ in range(59):
        if t_id_counter == 56: t_id_counter += 1
        sec = random.choice(sections)
        track = "T1" if sec.number_of_tracks == 1 else random.choice(["T1", "T2"])
        
        while True:
            entry = random_datetime(t_start, t_end)
            dur = random.randint(20, 90)
            exit_time = entry + timedelta(minutes=dur)
            
            if sec.section_id == "SEC-AB" and track == "T1":
                b_start = datetime(2026, 10, 15, 1, 0, 0)
                b_end = datetime(2026, 10, 15, 4, 0, 0)
                if not (exit_time <= b_start or entry >= b_end):
                    continue # Try again
            break
            
        t_type = random.choice(types)
        is_pass = t_type in ["EXPRESS", "MAIL", "PASSENGER", "MEMU", "DEMU"]
        is_frt = t_type == "FREIGHT"
        name = f"{random.choice(cities)} {random.choice(adjectives)}" if is_pass else f"Freight {random.randint(1000, 9999)}"
        
        trains.append(Train(
            train_id=f"TRAIN-{t_id_counter:03d}", train_name=name, train_type=t_type,
            section_id=sec.section_id, track_id=track,
            entry_time=entry, exit_time=exit_time, priority=random.choice(["HIGH", "MEDIUM", "LOW"]),
            is_passenger=is_pass, is_freight=is_frt
        ))
        t_id_counter += 1

    # Opp Group 2 NEG train
    trains.append(Train(
        train_id="TRAIN-056", train_name="Vidyanagar Express", train_type="EXPRESS",
        section_id="SEC-CD", track_id="T1",
        entry_time=datetime(2026, 10, 15, 7, 0, 0), exit_time=datetime(2026, 10, 15, 7, 35, 0),
        priority="HIGH", is_passenger=True, is_freight=False
    ))

    for tr in trains:
        session.add(tr)
    session.commit()
    return trains

def generate_block_windows(session: Session, sections):
    windows = []
    
    windows.append(BlockWindow(
        block_id="BLK-OPP-001", section_id="SEC-AB", track_id="T1",
        start_time=datetime(2026, 10, 15, 1, 0, 0), end_time=datetime(2026, 10, 15, 4, 0, 0),
        duration_minutes=180, block_type="COMBINED", power_available=True, available=True,
        status="AVAILABLE", source="SYNTHETIC-OPPORTUNITY-GROUP-1"
    ))
    windows.append(BlockWindow(
        block_id="BLK-NEG-001", section_id="SEC-CD", track_id="T1",
        start_time=datetime(2026, 10, 15, 6, 0, 0), end_time=datetime(2026, 10, 15, 9, 0, 0),
        duration_minutes=180, block_type="COMBINED", power_available=True, available=True,
        status="AVAILABLE", source="SYNTHETIC-NEGATIVE-GROUP-2"
    ))
    windows.append(BlockWindow(
        block_id="BLK-NEG-002", section_id="SEC-EF", track_id="T1",
        start_time=datetime(2026, 10, 15, 22, 0, 0), end_time=datetime(2026, 10, 15, 23, 30, 0),
        duration_minutes=90, block_type="TRACK", power_available=True, available=True,
        status="AVAILABLE", source="SYNTHETIC-NEGATIVE-GROUP-3"
    ))
    windows.append(BlockWindow(
        block_id="BLK-NEG-003", section_id="SEC-GH", track_id="T1",
        start_time=datetime(2026, 10, 16, 1, 0, 0), end_time=datetime(2026, 10, 16, 4, 0, 0),
        duration_minutes=180, block_type="SIGNAL", power_available=True, available=True,
        status="AVAILABLE", source="SYNTHETIC-NEGATIVE-GROUP-4"
    ))

    t_start = datetime(2026, 10, 14, 0, 0, 0)
    for i in range(1, 72):
        sec = random.choice(sections)
        track = "T1" if sec.number_of_tracks == 1 else random.choice(["T1", "T2"])
        start = random_datetime(t_start, datetime(2026, 10, 20, 0, 0, 0))
        dur = random.choice([60, 90, 120, 180, 240])
        end = start + timedelta(minutes=dur)
        status = random.choices(["AVAILABLE", "RESERVED", "APPROVED", "CANCELLED", "REQUESTED"], weights=[50, 10, 5, 5, 5])[0]
        avail = status == "AVAILABLE"
        
        windows.append(BlockWindow(
            block_id=f"BLK-{i:03d}", section_id=sec.section_id, track_id=track,
            start_time=start, end_time=end, duration_minutes=dur,
            block_type=random.choice(["TRACK", "POWER", "SIGNAL", "COMBINED"]),
            power_available=random.choice([True, False]), available=avail,
            status=status, source="SYNTHETIC-RANDOM"
        ))

    for w in windows:
        session.add(w)
    session.commit()
    return windows

def generate_resources(session: Session):
    resources = []
    
    eng_res = [
        ("Engineering Maintenance Crew A", "CREW", "Engineering"),
        ("Engineering Maintenance Crew B", "CREW", "Engineering"),
        ("Engineering Maintenance Crew C", "CREW", "Engineering"),
        ("Engineering Maintenance Crew D", "CREW", "Engineering"),
        ("Track Tamping Machine 1", "MACHINE", "Engineering"),
        ("Track Tamping Machine 2", "MACHINE", "Engineering"),
        ("Rail Grinding Machine", "MACHINE", "Engineering"),
        ("Ballast Regulator", "MACHINE", "Engineering"),
    ]
    for i, (name, rtype, dept) in enumerate(eng_res, 1):
        resources.append(Resource(
            resource_id=f"RES-ENG-{i:03d}", department=dept, resource_type=rtype, resource_name=name,
            capacity=random.randint(2, 10), available_from=datetime(2026, 10, 1, 0, 0, 0),
            available_until=datetime(2026, 12, 31, 23, 59, 59), status=get_status(["AVAILABLE", "DEPLOYED", "UNDER_MAINTENANCE"], [80, 15, 5])
        ))

    trd_res = [
        ("OHE Maintenance Team 1", "CREW", "TRD"),
        ("OHE Maintenance Team 2", "CREW", "TRD"),
        ("OHE Maintenance Team 3", "CREW", "TRD"),
        ("Tower Wagon Alpha", "MACHINE", "TRD"),
        ("Tower Wagon Beta", "MACHINE", "TRD"),
        ("HV Test Equipment Set 1", "EQUIPMENT", "TRD"),
        ("TRD Inspection Team", "INSPECTION_TEAM", "TRD"),
        ("Portable Earthing Kit", "EQUIPMENT", "TRD"),
    ]
    for i, (name, rtype, dept) in enumerate(trd_res, 1):
        resources.append(Resource(
            resource_id=f"RES-TRD-{i:03d}", department=dept, resource_type=rtype, resource_name=name,
            capacity=random.randint(2, 10), available_from=datetime(2026, 10, 1, 0, 0, 0),
            available_until=datetime(2026, 12, 31, 23, 59, 59), status=get_status(["AVAILABLE", "DEPLOYED", "UNDER_MAINTENANCE"], [80, 15, 5])
        ))

    snt_res = [
        ("S&T Signal Team 1", "CREW", "S&T"),
        ("S&T Signal Team 2", "CREW", "S&T"),
        ("Signal Testing Equipment", "EQUIPMENT", "S&T"),
        ("Point Machine Tester", "EQUIPMENT", "S&T"),
        ("S&T Inspection Team Beta", "INSPECTION_TEAM", "S&T"),
        ("Track Circuit Analyzer", "EQUIPMENT", "S&T"),
        ("Signaling Cable Tester", "EQUIPMENT", "S&T"),
    ]
    for i, (name, rtype, dept) in enumerate(snt_res, 1):
        resources.append(Resource(
            resource_id=f"RES-SNT-{i:03d}", department=dept, resource_type=rtype, resource_name=name,
            capacity=random.randint(2, 10), available_from=datetime(2026, 10, 1, 0, 0, 0),
            available_until=datetime(2026, 12, 31, 23, 59, 59), status=get_status(["AVAILABLE", "DEPLOYED", "UNDER_MAINTENANCE"], [80, 15, 5])
        ))

    resources.append(Resource(
        resource_id="RES-GEN-001", department="General", resource_type="CREW", resource_name="Emergency Response Team",
        capacity=15, available_from=datetime(2026, 10, 1, 0, 0, 0),
        available_until=datetime(2026, 12, 31, 23, 59, 59), status="AVAILABLE"
    ))

    # Opp Group 4 NEG
    resources.append(Resource(
        resource_id="RES-NEG-001", department="S&T", resource_type="INSPECTION_TEAM", resource_name="S&T Inspection Team Alpha",
        capacity=4, available_from=datetime(2026, 10, 1, 0, 0, 0),
        available_until=datetime(2026, 10, 15, 23, 59, 59), section_id="SEC-GH", status="UNAVAILABLE"
    ))

    for r in resources:
        session.add(r)
    session.commit()
    return resources

def export_to_csv(session: Session, model, filename):
    records = session.query(model).all()
    if not records:
        return
    
    headers = [col.name for col in model.__table__.columns]
    file_path = DATA_DIR / filename
    
    with open(file_path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        for record in records:
            row = [getattr(record, col) for col in headers]
            writer.writerow(row)

def main():
    args = parse_args()
    random.seed(args.seed)
    
    print("Connecting to database...")
    create_tables()
    
    db = SessionLocal()
    try:
        print("Clearing existing data...")
        clear_data(db)
        
        print("Generating sections...")
        sections = generate_sections(db)
        
        print("Generating assets...")
        assets = generate_assets(db, sections)
        
        print("Generating tasks...")
        tasks = generate_tasks(db, assets)
        
        print("Generating trains...")
        trains = generate_trains(db, sections)
        
        print("Generating block windows...")
        windows = generate_block_windows(db, sections)
        
        print("Generating resources...")
        resources = generate_resources(db)
        
        print("Exporting to CSV...")
        os.makedirs(DATA_DIR, exist_ok=True)
        export_to_csv(db, Section, 'sections.csv')
        export_to_csv(db, Asset, 'assets.csv')
        export_to_csv(db, MaintenanceTask, 'maintenance_tasks.csv')
        export_to_csv(db, Train, 'trains.csv')
        export_to_csv(db, BlockWindow, 'block_windows.csv')
        export_to_csv(db, Resource, 'resources.csv')
        
        print("\n" + "="*60)
        print("RailBlock AI — Database Seeded Successfully")
        print("="*60)
        print("Synthetic prototype data — not live Indian Railways data.")
        print("-" * 60)
        print(f"Sections:           {len(sections)}")
        print(f"Assets:            {len(assets)}")
        print(f"Maintenance Tasks: {len(tasks)}")
        print(f"Trains:             {len(trains)}")
        print(f"Block Windows:      {len(windows)}")
        print(f"Resources:          {len(resources)}")
        print("-" * 60)
        print("Database: railblock.db (if configured as SQLite default)")
        print(f"CSV files: {DATA_DIR}")
        print("="*60)
        
    finally:
        db.close()

if __name__ == "__main__":
    main()
