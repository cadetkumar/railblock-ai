import pytest
from pydantic import ValidationError
from datetime import datetime
from app.schemas.block_window import BlockWindowCreate

def test_list_blocks(client):
    response = client.get("/api/blocks")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data

def test_list_blocks_filter_section_id(client):
    response = client.get("/api/blocks?section_id=TEST-SEC-01")
    assert response.status_code == 200
    data = response.json()
    for block in data["data"]:
        assert block["section_id"] == "TEST-SEC-01"

def test_list_blocks_filter_block_type(client):
    response = client.get("/api/blocks?block_type=COMBINED")
    assert response.status_code == 200
    data = response.json()
    for block in data["data"]:
        assert block["block_type"] == "COMBINED"

def test_list_blocks_filter_available_true(client):
    response = client.get("/api/blocks?available=true")
    assert response.status_code == 200
    data = response.json()
    for block in data["data"]:
        assert block["available"] is True

def test_list_blocks_filter_available_false(client):
    response = client.get("/api/blocks?available=false")
    assert response.status_code == 200
    data = response.json()
    for block in data["data"]:
        assert block["available"] is False

def test_get_block_by_id(client):
    response = client.get("/api/blocks/TEST-BLK-001")
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["block_id"] == "TEST-BLK-001"

def test_get_block_not_found(client):
    response = client.get("/api/blocks/DOES-NOT-EXIST")
    assert response.status_code == 404
    assert "error" in response.json()

def test_block_validation_end_before_start():
    with pytest.raises(ValidationError):
        BlockWindowCreate(
            block_id="TEST", section_id="S", track_id="T1",
            start_time=datetime(2026, 1, 1, 10, 0),
            end_time=datetime(2026, 1, 1, 9, 0), # INVALID
            duration_minutes=60, block_type="TRACK",
            power_available=True, available=True, status="AVAILABLE"
        )
