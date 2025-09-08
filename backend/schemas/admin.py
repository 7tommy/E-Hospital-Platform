from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class AdminCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class AdminUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    is_active: Optional[bool] = None

class AdminResponse(BaseModel):
    id: int
    username: str
    email: str
    is_active: bool
    created_at: datetime
    last_login: Optional[datetime] = None

    class Config:
        from_attributes = True

class SystemStats(BaseModel):
    total_users: int
    total_doctors: int
    total_patients: int
    total_appointments: int
    active_appointments: int
    completed_appointments: int
    system_uptime: str

class UserReport(BaseModel):
    user_id: int
    username: str
    email: str
    role: str
    created_at: datetime
    last_login: Optional[datetime] = None
    is_active: bool

class AppointmentReport(BaseModel):
    appointment_id: int
    patient_name: str
    doctor_name: str
    appointment_date: datetime
    status: str
    created_at: datetime

class AdminDoctorCreate(BaseModel):
    name: str
    email: str
    password: str
    specialty: str
    license_number: str
    experience: Optional[int] = None
    education: Optional[str] = None
    certifications: Optional[str] = None
    consultation_fee: Optional[float] = None
    phone_number: Optional[str] = None
    availability: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
