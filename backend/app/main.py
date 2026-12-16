
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import get_db
from app.database import Base, engine
import app.models

app = FastAPI(
    title="SENTINEL AI",
    description="Digital Threat Intelligence and Autonomous Cyber Defense Platform",
    version="0.2.0",
)
@app.on_event("startup")
def create_database_tables():
    Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return {
        "project": "SENTINEL AI",
        "status": "running",
        "message": "Welcome to SENTINEL AI"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/health/database")
def database_health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {
            "database": "connected",
            "status": "healthy"
        }
    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        ) from exc
