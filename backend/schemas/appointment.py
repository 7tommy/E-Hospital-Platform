from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from backend.database.models import AppointmentStatus

class AppointmentCreate(BaseModel):
    doctor_id: int
    appointment_date: datetime
    symptoms: Optional[str] = None
    notes: Optional[str] = None

class AppointmentUpdate(BaseModel):
    status: AppointmentStatus
    notes: Optional[str] = None

class AppointmentResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    appointment_date: datetime
    status: AppointmentStatus
    symptoms: Optional[str] = None
    notes: Optional[str] = None

    class Config:
        from_attributes = True 