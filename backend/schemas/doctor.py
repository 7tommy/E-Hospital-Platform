from pydantic import BaseModel
from typing import Optional
from backend.database.models import Specialization

class DoctorCreate(BaseModel):
    specialization: Specialization
    license_number: str
    years_of_experience: Optional[int] = None
    education: Optional[str] = None
    certifications: Optional[str] = None
    consultation_fee: Optional[float] = None
    profile_image: Optional[str] = None
    phone_number: Optional[str] = None
    availability_schedule: Optional[str] = None
    location: Optional[str] = None
    expertise_description: Optional[str] = None

class DoctorUpdate(BaseModel):
    specialization: Optional[Specialization] = None
    license_number: Optional[str] = None
    years_of_experience: Optional[int] = None
    education: Optional[str] = None
    certifications: Optional[str] = None
    is_available: Optional[bool] = None
    consultation_fee: Optional[float] = None
    profile_image: Optional[str] = None
    phone_number: Optional[str] = None
    availability_schedule: Optional[str] = None
    location: Optional[str] = None
    expertise_description: Optional[str] = None

class DoctorResponse(BaseModel):
    id: int
    user_id: int
    specialization: Specialization
    license_number: str
    years_of_experience: Optional[int] = None
    education: Optional[str] = None
    certifications: Optional[str] = None
    is_available: bool
    consultation_fee: Optional[float] = None
    profile_image: Optional[str] = None
    phone_number: Optional[str] = None
    availability_schedule: Optional[str] = None
    location: Optional[str] = None
    rating: Optional[float] = None
    review_count: Optional[int] = None
    expertise_description: Optional[str] = None

    class Config:
        from_attributes = True 