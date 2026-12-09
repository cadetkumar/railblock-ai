def test_list_assets(client):
    response = client.get("/api/assets")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data["data"], list)

def test_list_assets_filter_department(client):
    response = client.get("/api/assets?department=Engineering")
    assert response.status_code == 200
    data = response.json()
    for asset in data["data"]:
        assert asset["department"] == "Engineering"

def test_list_assets_filter_section_id(client):
    response = client.get("/api/assets?section_id=TEST-SEC-01")
    assert response.status_code == 200
    data = response.json()
    for asset in data["data"]:
        assert asset["section_id"] == "TEST-SEC-01"

def test_list_assets_filter_status(client):
    response = client.get("/api/assets?status=OPERATIONAL")
    assert response.status_code == 200
    data = response.json()
    for asset in data["data"]:
        assert asset["status"] == "OPERATIONAL"

def test_list_assets_filter_criticality(client):
    response = client.get("/api/assets?criticality=7")
    assert response.status_code == 200
    data = response.json()
    for asset in data["data"]:
        assert asset["criticality"] == 7

def test_get_asset_by_id(client):
    response = client.get("/api/assets/TEST-ENG-ASSET-001")
    assert response.status_code == 200
    data = response.json()
    assert data["data"]["asset_id"] == "TEST-ENG-ASSET-001"

def test_get_asset_not_found(client):
    response = client.get("/api/assets/DOES-NOT-EXIST")
    assert response.status_code == 404
    data = response.json()
    assert "error" in data

def test_list_assets_pagination(client):
    response = client.get("/api/assets?page_size=1")
    assert response.status_code == 200
    data = response.json()
    assert len(data["data"]) == 1
    assert data["page_size"] == 1
