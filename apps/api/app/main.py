import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

DEFAULT_WEB_ORIGINS = "http://localhost:3000"
NAMES = ["Sachin", "Jenny"]


def parse_origins(raw: str) -> list[str]:
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


def create_app(web_origins: str | None = None) -> FastAPI:
    raw = web_origins if web_origins is not None else os.getenv("WEB_ORIGINS", DEFAULT_WEB_ORIGINS)
    app = FastAPI(title="API")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=parse_origins(raw),
        allow_methods=["GET"],
        allow_headers=[],
    )

    @app.get("/api/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @app.get("/api/names")
    def names() -> list[str]:
        return list(NAMES)

    return app


app = create_app()
