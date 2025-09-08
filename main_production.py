import os
import logging
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
import uvicorn
from contextlib import asynccontextmanager
from pathlib import Path

from backend.database.database import engine, Base
from backend.routers import auth, patients, doctors, appointments, chat, admin
from backend.core.config import settings
from backend.core.security import get_current_user

# Setup logging
def setup_logging():
    """Setup logging configuration for production"""
    log_dir = Path("logs")
    log_dir.mkdir(exist_ok=True)
    
    logging.basicConfig(
        level=getattr(logging, settings.LOG_LEVEL),
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
        handlers=[
            logging.FileHandler(settings.LOG_FILE),
            logging.StreamHandler()
        ]
    )
    
    # Reduce noise from third-party libraries
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)
    logging.getLogger("uvicorn.error").setLevel(logging.WARNING)

# Create database tables
Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager"""
    # Startup
    setup_logging()
    logger = logging.getLogger(__name__)
    logger.info("Starting E-Hospital Platform...")
    
    # Create necessary directories
    Path("uploads").mkdir(exist_ok=True)
    Path("uploads/doctors").mkdir(exist_ok=True)
    Path("uploads/patients").mkdir(exist_ok=True)
    Path("logs").mkdir(exist_ok=True)
    
    logger.info("E-Hospital Platform started successfully")
    yield
    
    # Shutdown
    logger.info("Shutting down E-Hospital Platform...")

app = FastAPI(
    title="Intelligent Electronic Healthcare Automation Platform",
    description="AI-driven healthcare platform with diagnosis and appointment booking",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/api/docs" if settings.DEBUG else None,
    redoc_url="/api/redoc" if settings.DEBUG else None
)

# CORS middleware with production settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory="frontend/static"), name="static")
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(patients.router, prefix="/api/patients", tags=["Patients"])
app.include_router(doctors.router, prefix="/api/doctors", tags=["Doctors"])
app.include_router(appointments.router, prefix="/api/appointments", tags=["Appointments"])
app.include_router(chat.router, prefix="/api", tags=["Chat"])
app.include_router(admin.router, prefix="/api", tags=["Admin"])

@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "message": "E-Hospital Platform API",
        "version": "1.0.0",
        "docs": "/api/docs" if settings.DEBUG else "Documentation disabled in production"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring"""
    return {
        "status": "healthy",
        "service": "E-Hospital Platform",
        "version": "1.0.0",
        "environment": "production" if not settings.DEBUG else "development"
    }

@app.get("/api/protected")
async def protected_route(current_user = Depends(get_current_user)):
    """Protected route example"""
    return {"message": "This is a protected route", "user": current_user.email}

# Let FastAPI handle exceptions naturally

if __name__ == "__main__":
    # Production server configuration
    uvicorn.run(
        "main_production:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level=settings.LOG_LEVEL.lower(),
        access_log=True,
        workers=1  # For production, use multiple workers with a process manager
    )
