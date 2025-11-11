from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base
from app.routers import auth_router, notes_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Keep Notes API",
    description="A simple and beautiful note-taking API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router.router)
app.include_router(notes_router.router)

@app.get("/")
def root():
    return {"message": "Keep Notes API", "version": "1.0.0"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
