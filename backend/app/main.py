from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import create_db_and_tables
from app.routers import sessions, generate
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Discovery Studio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "*")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    create_db_and_tables()


app.include_router(sessions.router, prefix="/api")
app.include_router(generate.router, prefix="/api")


@app.get("/health")
def health():
    return {"status": "ok", "service": "Discovery Studio API — ALAIDE LLC"}
