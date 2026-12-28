"""ValueLens FastAPI 入口。

啟動：
    cd backend
    uvicorn app.main:app --reload --port 8000

資料庫為空時會自動匯入 data/seed.json（可用 VALUE_LENS_AUTO_SEED=0 關閉）。
"""

from __future__ import annotations

import os
from contextlib import asynccontextmanager
from typing import AsyncIterator

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from . import db
from .routes import public
from .seed import seed

APP_VERSION = public.APP_VERSION
SCHEMA_VERSION = public.SCHEMA_VERSION


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    db.init_db()
    if os.environ.get("VALUE_LENS_AUTO_SEED", "1") != "0":
        with db.connect() as conn:
            company_count = conn.execute("SELECT COUNT(*) AS n FROM companies").fetchone()["n"]
        if company_count == 0:
            seed()
    yield


app = FastAPI(
    title="ValueLens API",
    description="長期價值投資評估網站的公開唯讀 API（只回傳已發布資料）。",
    version=APP_VERSION,
    lifespan=lifespan,
)

_origins = [
    origin.strip()
    for origin in os.environ.get(
        "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException) -> JSONResponse:
    detail = exc.detail
    if isinstance(detail, dict) and "code" in detail:
        payload = {
            "error": {
                "code": detail.get("code", "http_error"),
                "message": detail.get("message", ""),
                "details": detail.get("details", {}),
            }
        }
    else:
        payload = {
            "error": {"code": "http_error", "message": str(detail), "details": {}}
        }
    return JSONResponse(status_code=exc.status_code, content=payload)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    request: Request, exc: RequestValidationError
) -> JSONResponse:
    return JSONResponse(
        status_code=422,
        content={
            "error": {
                "code": "validation_error",
                "message": "請求參數驗證失敗",
                "details": {"errors": exc.errors()},
            }
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    return JSONResponse(
        status_code=500,
        content={
            "error": {
                "code": "internal_error",
                "message": "伺服器內部錯誤",
                "details": {},
            }
        },
    )


app.include_router(public.router)


@app.get("/")
def root() -> dict[str, str]:
    return {
        "name": "ValueLens API",
        "version": APP_VERSION,
        "schema_version": SCHEMA_VERSION,
        "docs": "/docs",
    }
