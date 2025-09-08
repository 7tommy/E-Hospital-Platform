from pydantic_settings import BaseSettings
from typing import List
import os

class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "sqlite:///./ehospital.db"
    TEST_DATABASE_URL: str = "sqlite:///./ehospital_test.db"
    
    # Security
    SECRET_KEY: str = "your-secret-key-here-make-it-long-and-random"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Azure AI Inference (for chat)
    AZURE_AI_ENDPOINT: str = "https://models.github.ai/inference"
    AZURE_AI_MODEL: str = "openai/gpt-4o"
    AZURE_AI_TOKEN: str = "YOUR_GITHUB_TOKEN_HERE"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379"
    
    # Application
    DEBUG: bool = True
    ALLOWED_HOSTS: str = "localhost,127.0.0.1"
    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:3001,http://127.0.0.1:3000,http://127.0.0.1:3001"
    
    # Server Configuration
    HOST: str = "0.0.0.0"
    PORT: str = "8000"
    
    # Logging Configuration
    LOG_LEVEL: str = "INFO"
    LOG_FILE: str = "logs/ehospital.log"
    
    # Email
    SMTP_SERVER: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USERNAME: str = ""
    SMTP_PASSWORD: str = ""
    
    # File Upload
    MAX_FILE_SIZE: int = 10485760  # 10MB
    UPLOAD_DIR: str = "./uploads"
    
    # Backup Configuration
    BACKUP_DIR: str = "/var/backups/ehospital"
    BACKUP_RETENTION_DAYS: str = "7"
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings() 