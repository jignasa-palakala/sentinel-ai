
from fastapi import FastAPI

app = FastAPI(
    title="SENTINEL AI",
    description="Digital Threat Intelligence and Autonomous Cyber Defense Platform",
    version="0.1.0",
)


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
