def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert "status" in data
    assert "database" in data

def test_list_sections(client):
    response = client.get("/api/sections")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data
    assert "count" in data
    assert data["count"] >= 2
    assert len(data["data"]) >= 2

def test_list_sections_pagination(client):
    response = client.get("/api/sections?page=1&page_size=1")
    assert response.status_code == 200
    data = response.json()
    assert len(data["data"]) == 1
    assert data["page_size"] == 1

def test_get_section_by_id(client):
    response = client.get("/api/sections/TEST-SEC-01")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data
    assert data["data"]["section_id"] == "TEST-SEC-01"

def test_get_section_not_found(client):
    response = client.get("/api/sections/DOES-NOT-EXIST")
    assert response.status_code == 404
    data = response.json()
    assert "error" in data
