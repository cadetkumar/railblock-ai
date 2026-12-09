import pytest
from pydantic import ValidationError
from datetime import datetime
from app.schemas.train import TrainCreate

def test_list_trains(client):
    response = client.get("/api/trains")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data

def test_list_trains_filter_section_id(client):
    response = client.get("/api/trains?section_id=TEST-SEC-01")
    assert response.status_code == 200
    data = response.json()
    for train in data["data"]:
        assert train["section_id"] == "TEST-SEC-01"

def test_list_trains_filter_train_type(client):
    response = client.get("/api/trains?train_type=EXPRESS")
    assert response.status_code == 200
    data = response.json()
    for train in data["data"]:
        assert train["train_type"] == "EXPRESS"

def test_list_trains_filter_priority(client):
    response = client.get("/api/trains?priority=HIGH")
    assert response.status_code == 200
    data = response.json()
    for train in data["data"]:
        assert train["priority"] == "HIGH"

def test_get_train_by_id(client):
    response = client.get("/api/trains/TEST-TRAIN-001")
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["train_id"] == "TEST-TRAIN-001"

def test_get_train_not_found(client):
    response = client.get("/api/trains/DOES-NOT-EXIST")
    assert response.status_code == 404
    assert "error" in response.json()

def test_train_validation_exit_before_entry():
    with pytest.raises(ValidationError):
        TrainCreate(
            train_id="TEST", section_id="S", train_type="EXPRESS",
            priority="HIGH", is_passenger=True, is_freight=False,
            entry_time=datetime(2026, 1, 1, 10, 0),
            exit_time=datetime(2026, 1, 1, 9, 0),  # INVALID
            track_id="T1", direction="UP", days_of_operation="ALL"
        )
