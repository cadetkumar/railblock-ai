import pytest
from pydantic import ValidationError
from datetime import datetime
from app.schemas.resource import ResourceCreate

def test_list_resources(client):
    response = client.get("/api/resources")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data

def test_list_resources_filter_department(client):
    response = client.get("/api/resources?department=Engineering")
    assert response.status_code == 200
    data = response.json()
    for resource in data["data"]:
        assert resource["department"] == "Engineering"

def test_list_resources_filter_resource_type(client):
    response = client.get("/api/resources?resource_type=CREW")
    assert response.status_code == 200
    data = response.json()
    for resource in data["data"]:
        assert resource["resource_type"] == "CREW"

def test_list_resources_filter_section_id(client):
    response = client.get("/api/resources?section_id=TEST-SEC-01")
    assert response.status_code == 200
    data = response.json()
    for resource in data["data"]:
        assert resource["section_id"] == "TEST-SEC-01"

def test_list_resources_filter_status(client):
    response = client.get("/api/resources?status=AVAILABLE")
    assert response.status_code == 200
    data = response.json()
    for resource in data["data"]:
        assert resource["status"] == "AVAILABLE"

def test_get_resource_by_id(client):
    response = client.get("/api/resources/TEST-RES-001")
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["resource_id"] == "TEST-RES-001"

def test_get_resource_not_found(client):
    response = client.get("/api/resources/DOES-NOT-EXIST")
    assert response.status_code == 404
    assert "error" in response.json()

def test_resource_validation_availability_times():
    with pytest.raises(ValidationError):
        ResourceCreate(
            resource_id="TEST", department="Engineering", resource_type="CREW",
            resource_name="Test", capacity=5,
            available_from=datetime(2026, 1, 2, 0, 0),
            available_until=datetime(2026, 1, 1, 0, 0), # INVALID
            section_id="S", status="AVAILABLE"
        )
