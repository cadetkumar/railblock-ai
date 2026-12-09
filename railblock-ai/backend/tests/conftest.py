import pytest
import sys
from pathlib import Path

# Ensure `backend/` is on the path
BACKEND_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BACKEND_DIR))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from datetime import datetime, date, time

from app.main import app
from app.db.database import get_db
from app.db.base import Base
import app.models as _app_models  # register all models; alias prevents rebinding 'app' name
from app.models import Section, Asset, MaintenanceTask, Train, BlockWindow, Resource

TEST_DATABASE_URL = "sqlite:///:memory:"


@pytest.fixture(scope="session")
def test_engine():
    engine = create_engine(
        TEST_DATABASE_URL,
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,  # ensures create_all and sessions share the same in-memory DB
    )
    Base.metadata.create_all(bind=engine)
    yield engine
    Base.metadata.drop_all(bind=engine)


def _clear_test_data(session):
    """Delete all rows in FK-safe order (children before parents)."""
    session.query(MaintenanceTask).delete()
    session.query(Train).delete()
    session.query(BlockWindow).delete()
    session.query(Resource).delete()
    session.query(Asset).delete()
    session.query(Section).delete()


def _insert_test_data(session):
    """Insert minimal deterministic test data matching the actual model fields."""

    # --- Sections ---
    sec1 = Section(
        section_id="TEST-SEC-01",
        section_name="Testville Jn - Mockpur",
        from_station="Testville Junction",
        to_station="Mockpur",
        division="Test Division",
        zone="Test Zone",
        distance_km=25.5,
        number_of_tracks=2,
        electrified=True,
        active=True,
    )
    sec2 = Section(
        section_id="TEST-SEC-02",
        section_name="Mockpur - Demoabad",
        from_station="Mockpur",
        to_station="Demoabad",
        division="Test Division",
        zone="Test Zone",
        distance_km=15.0,
        number_of_tracks=1,
        electrified=True,
        active=True,
    )
    session.add_all([sec1, sec2])
    session.flush()

    # --- Assets ---
    asset1 = Asset(
        asset_id="TEST-ENG-ASSET-001",
        section_id="TEST-SEC-01",
        department="Engineering",
        asset_type="Track Segment",
        asset_name="Test Track Segment A",
        track_id="T1",
        chainage=10.0,
        criticality=7,
        condition_score=55.0,
        installation_date=date(2010, 1, 15),
        last_maintenance_date=date(2026, 1, 10),
        next_due_date=date(2026, 12, 1),
        status="DEGRADED",
    )
    asset2 = Asset(
        asset_id="TEST-TRD-ASSET-001",
        section_id="TEST-SEC-01",
        department="TRD",
        asset_type="OHE Mast",
        asset_name="Test OHE Mast B",
        track_id="T1",
        chainage=12.5,
        criticality=5,
        condition_score=70.0,
        installation_date=date(2012, 6, 1),
        last_maintenance_date=date(2026, 3, 20),
        next_due_date=date(2026, 11, 1),
        status="OPERATIONAL",
    )
    asset3 = Asset(
        asset_id="TEST-SNT-ASSET-001",
        section_id="TEST-SEC-02",
        department="S&T",
        asset_type="Signal",
        asset_name="Test Signal C",
        track_id="T1",
        chainage=5.0,
        criticality=8,
        condition_score=40.0,
        installation_date=date(2008, 3, 10),
        last_maintenance_date=date(2025, 11, 5),
        next_due_date=date(2026, 10, 15),
        status="DEGRADED",
    )
    session.add_all([asset1, asset2, asset3])
    session.flush()

    # --- Maintenance Tasks ---
    task1 = MaintenanceTask(
        task_id="TEST-ENG-TASK-001",
        asset_id="TEST-ENG-ASSET-001",
        section_id="TEST-SEC-01",
        department="Engineering",
        task_type="Track Inspection",
        description="Inspect track segment for wear at chainage 10.0-10.5",
        severity=7,
        asset_criticality=7,
        safety_critical=True,
        due_date=date(2026, 11, 1),
        overdue_days=0,
        estimated_duration_minutes=90,
        minimum_duration_minutes=60,
        maximum_duration_minutes=120,
        required_block_type="TRACK",
        power_isolation_required=False,
        track_isolation_required=True,
        preferred_start_time=time(1, 0),
        preferred_end_time=time(5, 0),
        status="PENDING",
        track_id="T1",
        chainage_start=10.0,
        chainage_end=10.5,
        work_zone_id="WZ-TEST-001",
    )
    task2 = MaintenanceTask(
        task_id="TEST-TRD-TASK-001",
        asset_id="TEST-TRD-ASSET-001",
        section_id="TEST-SEC-01",
        department="TRD",
        task_type="OHE Mast Inspection",
        description="Check OHE mast tension at chainage 10.0-10.5",
        severity=5,
        asset_criticality=5,
        safety_critical=False,
        due_date=date(2026, 11, 15),
        overdue_days=0,
        estimated_duration_minutes=60,
        minimum_duration_minutes=45,
        maximum_duration_minutes=90,
        required_block_type="POWER",
        power_isolation_required=True,
        track_isolation_required=False,
        status="PENDING",
        track_id="T1",
        chainage_start=10.0,
        chainage_end=10.5,
        work_zone_id="WZ-TEST-001",
    )
    task3 = MaintenanceTask(
        task_id="TEST-SNT-TASK-001",
        asset_id="TEST-SNT-ASSET-001",
        section_id="TEST-SEC-02",
        department="S&T",
        task_type="Signal Testing",
        description="Signal lamp and relay test at chainage 5.0-5.5",
        severity=8,
        asset_criticality=8,
        safety_critical=True,
        due_date=date(2026, 10, 20),
        overdue_days=0,
        estimated_duration_minutes=45,
        minimum_duration_minutes=30,
        maximum_duration_minutes=60,
        required_block_type="SIGNAL",
        power_isolation_required=False,
        track_isolation_required=False,
        status="SCHEDULED",
        track_id="T1",
        chainage_start=5.0,
        chainage_end=5.5,
        work_zone_id="WZ-TEST-002",
    )
    session.add_all([task1, task2, task3])
    session.flush()

    # --- Trains ---
    train1 = Train(
        train_id="TEST-TRAIN-001",
        train_name="Testville Express",
        train_type="EXPRESS",
        section_id="TEST-SEC-01",
        track_id="T1",
        entry_time=datetime(2026, 10, 15, 6, 0),
        exit_time=datetime(2026, 10, 15, 6, 30),
        priority="HIGH",
        is_passenger=True,
        is_freight=False,
    )
    train2 = Train(
        train_id="TEST-TRAIN-002",
        train_name="Mockpur Goods",
        train_type="FREIGHT",
        section_id="TEST-SEC-02",
        track_id="T1",
        entry_time=datetime(2026, 10, 15, 8, 0),
        exit_time=datetime(2026, 10, 15, 9, 0),
        priority="LOW",
        is_passenger=False,
        is_freight=True,
    )
    session.add_all([train1, train2])
    session.flush()

    # --- Block Windows ---
    block1 = BlockWindow(
        block_id="TEST-BLK-001",
        section_id="TEST-SEC-01",
        track_id="T1",
        start_time=datetime(2026, 10, 15, 1, 0),
        end_time=datetime(2026, 10, 15, 4, 0),
        duration_minutes=180,
        block_type="COMBINED",
        power_available=True,
        available=True,
        status="AVAILABLE",
        source="SYNTHETIC",
    )
    block2 = BlockWindow(
        block_id="TEST-BLK-002",
        section_id="TEST-SEC-02",
        track_id="T1",
        start_time=datetime(2026, 10, 15, 22, 0),
        end_time=datetime(2026, 10, 15, 23, 30),
        duration_minutes=90,
        block_type="TRACK",
        power_available=True,
        available=False,
        status="RESERVED",
        source="SYNTHETIC",
    )
    session.add_all([block1, block2])
    session.flush()

    # --- Resources ---
    res1 = Resource(
        resource_id="TEST-RES-001",
        department="Engineering",
        resource_type="CREW",
        resource_name="Test Engineering Crew",
        capacity=5,
        available_from=datetime(2026, 10, 1, 0, 0),
        available_until=datetime(2026, 12, 31, 23, 59, 59),
        section_id="TEST-SEC-01",
        status="AVAILABLE",
    )
    res2 = Resource(
        resource_id="TEST-RES-002",
        department="S&T",
        resource_type="INSPECTION_TEAM",
        resource_name="Test S&T Inspection Team",
        capacity=3,
        available_from=datetime(2026, 10, 1, 0, 0),
        available_until=datetime(2026, 10, 15, 23, 59, 59),
        section_id="TEST-SEC-02",
        status="UNAVAILABLE",
    )
    session.add_all([res1, res2])


@pytest.fixture(scope="function")
def db(test_engine):
    TestingSessionLocal = sessionmaker(bind=test_engine)
    session = TestingSessionLocal()

    _clear_test_data(session)
    session.commit()

    _insert_test_data(session)
    session.commit()

    yield session

    session.rollback()
    _clear_test_data(session)
    session.commit()
    session.close()


@pytest.fixture(scope="function")
def client(db):
    def override_get_db():
        yield db

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()
