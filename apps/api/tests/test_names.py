from fastapi.testclient import TestClient

from app.main import create_app


def client() -> TestClient:
    return TestClient(create_app())


def test_names_returns_the_fixed_list_in_order():
    response = client().get("/api/names")
    assert response.status_code == 200
    assert response.json() == ["Sachin", "Jenny"]


def test_names_response_is_json():
    response = client().get("/api/names")
    assert response.status_code == 200
    assert response.headers["content-type"].startswith("application/json")


def test_names_cors_allows_default_web_origin():
    response = client().get("/api/names", headers={"Origin": "http://localhost:3000"})
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"


def test_names_cors_rejects_unlisted_origin():
    response = client().get("/api/names", headers={"Origin": "http://evil.example"})
    assert response.status_code == 200
    assert "access-control-allow-origin" not in response.headers
