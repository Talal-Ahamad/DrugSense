from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.database import client
from app.routes.auth import router as auth_router


app = FastAPI(
    title="DrugSense API",
    description="Backend API for DrugSense",
    version="1.0.0"
)


# Allow the DrugSense web frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router)


@app.get("/")
def home():
    return {
        "message": "DrugSense API is running"
    }


@app.get("/database-test")
def database_test():
    client.admin.command("ping")

    return {
        "message": "MongoDB connected successfully"
    }