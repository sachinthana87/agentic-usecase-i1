import pytest
from fastapi.testclient import TestClient

from app.main import create_app


@pytest.fixture(autouse=True)
def _no_web_origins_env(monkeypatch):
    monkeypatch.delenv("WEB_ORIGINS", raising=False)


def client(origins: str | None = None) -> TestClient:
    return TestClient(create_app(origins))


def test_health_returns_ok():
    response = client().get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_cors_allows_default_web_origin():
    response = client().get("/api/health", headers={"Origin": "http://localhost:3000"})
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3000"


def test_cors_rejects_unlisted_origin():
    response = client().get("/api/health", headers={"Origin": "http://evil.example"})
    assert "access-control-allow-origin" not in response.headers


def test_cors_origins_are_configurable():
    response = client("https://app.example").get(
        "/api/health", headers={"Origin": "https://app.example"}
    )
    assert response.headers.get("access-control-allow-origin") == "https://app.example"
