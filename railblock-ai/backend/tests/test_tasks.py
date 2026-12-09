import pytest
from pydantic import ValidationError
from datetime import date
from app.schemas.maintenance_task import MaintenanceTaskCreate

def test_list_tasks(client):
    response = client.get("/api/tasks")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data

def test_list_tasks_filter_department(client):
    response = client.get("/api/tasks?department=Engineering")
    assert response.status_code == 200
    data = response.json()
    for task in data["data"]:
        assert task["department"] == "Engineering"

def test_list_tasks_filter_section_id(client):
    response = client.get("/api/tasks?section_id=TEST-SEC-01")
    assert response.status_code == 200
    data = response.json()
    for task in data["data"]:
        assert task["section_id"] == "TEST-SEC-01"

def test_list_tasks_filter_status(client):
    response = client.get("/api/tasks?status=PENDING")
    assert response.status_code == 200
    data = response.json()
    for task in data["data"]:
        assert task["status"] == "PENDING"

def test_list_tasks_filter_safety_critical(client):
    response = client.get("/api/tasks?safety_critical=true")
    assert response.status_code == 200
    data = response.json()
    for task in data["data"]:
        assert task["safety_critical"] is True

def test_list_tasks_filter_severity_min(client):
    response = client.get("/api/tasks?severity_min=7")
    assert response.status_code == 200
    data = response.json()
    for task in data["data"]:
        assert task["severity"] >= 7

def test_list_tasks_filter_due_before(client):
    response = client.get("/api/tasks?due_before=2026-11-30")
    assert response.status_code == 200
    data = response.json()
    assert len(data["data"]) > 0

def test_get_task_by_id(client):
    response = client.get("/api/tasks/TEST-ENG-TASK-001")
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["task_id"] == "TEST-ENG-TASK-001"

def test_get_task_not_found(client):
    response = client.get("/api/tasks/DOES-NOT-EXIST")
    assert response.status_code == 404
    assert "error" in response.json()

def test_list_tasks_pagination(client):
    response = client.get("/api/tasks?page_size=1")
    assert response.status_code == 200
    data = response.json()
    assert len(data["data"]) == 1
    assert data["page_size"] == 1

def test_task_validation_severity_range():
    with pytest.raises(ValidationError):
        MaintenanceTaskCreate(
            task_id="TEST", asset_id="A", section_id="S",
            department="Engineering", task_type="Test", description="Test",
            severity=11,  # INVALID
            asset_criticality=5, safety_critical=False,
            due_date=date.today(), overdue_days=0,
            estimated_duration_minutes=60, minimum_duration_minutes=30, maximum_duration_minutes=90,
            required_block_type="NONE", power_isolation_required=False, track_isolation_required=False,
            status="PENDING", track_id="T1", chainage_start=0.0, chainage_end=1.0, work_zone_id="WZ-001"
        )

def test_task_validation_duration_constraint():
    with pytest.raises(ValidationError):
        MaintenanceTaskCreate(
            task_id="TEST", asset_id="A", section_id="S",
            department="Engineering", task_type="Test", description="Test",
            severity=5,
            asset_criticality=5, safety_critical=False,
            due_date=date.today(), overdue_days=0,
            estimated_duration_minutes=20, minimum_duration_minutes=30, maximum_duration_minutes=90, # INVALID (min > estimated)
            required_block_type="NONE", power_isolation_required=False, track_isolation_required=False,
            status="PENDING", track_id="T1", chainage_start=0.0, chainage_end=1.0, work_zone_id="WZ-001"
        )

def test_task_validation_preferred_times():
    from datetime import time as t
    with pytest.raises(ValidationError):
        MaintenanceTaskCreate(
            task_id="TEST", asset_id="A", section_id="S",
            department="Engineering", task_type="Test", description="Test",
            severity=5, asset_criticality=5, safety_critical=False,
            due_date=date.today(), overdue_days=0,
            estimated_duration_minutes=60, minimum_duration_minutes=30, maximum_duration_minutes=90,
            required_block_type="NONE", power_isolation_required=False, track_isolation_required=False,
            preferred_start_time=t(5, 0), preferred_end_time=t(1, 0),  # INVALID: end < start
            status="PENDING", track_id="T1", chainage_start=0.0, chainage_end=1.0, work_zone_id="WZ-001"
        )

def test_task_validation_chainage():
    with pytest.raises(ValidationError):
        MaintenanceTaskCreate(
            task_id="TEST", asset_id="A", section_id="S",
            department="Engineering", task_type="Test", description="Test",
            severity=5,
            asset_criticality=5, safety_critical=False,
            due_date=date.today(), overdue_days=0,
            estimated_duration_minutes=60, minimum_duration_minutes=30, maximum_duration_minutes=90,
            required_block_type="NONE", power_isolation_required=False, track_isolation_required=False,
            status="PENDING", track_id="T1", chainage_start=2.0, chainage_end=1.0, work_zone_id="WZ-001" # INVALID
        )
