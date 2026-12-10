import pytest


@pytest.fixture(autouse=True)
def _no_web_origins_env(monkeypatch):
    monkeypatch.delenv("WEB_ORIGINS", raising=False)
