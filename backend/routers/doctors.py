from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
import os
import shutil
from pathlib import Path

from backend.database.database import get_db
from backend.database.models import User, Doctor, UserRole, Specialization
from backend.core.security import get_current_user
from backend.schemas.doctor import DoctorCreate, DoctorResponse, DoctorUpdate

router = APIRouter()

@router.post("/", response_model=DoctorResponse)
async def create_doctor_profile(
    doctor_data: DoctorCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new doctor profile"""
    if current_user.role != UserRole.DOCTOR:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only doctors can create doctor profiles"
        )
    
    # Check if doctor profile already exists
    existing_doctor = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if existing_doctor:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Doctor profile already exists"
        )
    
    # Create doctor profile
    db_doctor = Doctor(
        user_id=current_user.id,
        specialization=doctor_data.specialization,
        license_number=doctor_data.license_number,
        years_of_experience=doctor_data.years_of_experience,
        education=doctor_data.education,
        certifications=doctor_data.certifications,
        consultation_fee=doctor_data.consultation_fee,
        profile_image=doctor_data.profile_image,
        phone_number=doctor_data.phone_number,
        availability_schedule=doctor_data.availability_schedule,
        location=doctor_data.location,
        expertise_description=doctor_data.expertise_description
    )
    
    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)
    
    return DoctorResponse(
        id=db_doctor.id,
        user_id=db_doctor.user_id,
        specialization=db_doctor.specialization,
        license_number=db_doctor.license_number,
        years_of_experience=db_doctor.years_of_experience,
        education=db_doctor.education,
        certifications=db_doctor.certifications,
        is_available=db_doctor.is_available,
        consultation_fee=db_doctor.consultation_fee,
        profile_image=db_doctor.profile_image,
        phone_number=db_doctor.phone_number,
        availability_schedule=db_doctor.availability_schedule,
        location=db_doctor.location,
        rating=db_doctor.rating,
        review_count=db_doctor.review_count,
        expertise_description=db_doctor.expertise_description
    )

@router.get("/me", response_model=DoctorResponse)
async def get_my_doctor_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user's doctor profile"""
    doctor = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if not doctor:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor profile not found"
        )
    
    return DoctorResponse(
        id=doctor.id,
        user_id=doctor.user_id,
        specialization=doctor.specialization,
        license_number=doctor.license_number,
        years_of_experience=doctor.years_of_experience,
        education=doctor.education,
        certifications=doctor.certifications,
        is_available=doctor.is_available,
        consultation_fee=doctor.consultation_fee,
        profile_image=doctor.profile_image,
        phone_number=doctor.phone_number,
        availability_schedule=doctor.availability_schedule,
        location=doctor.location,
        rating=doctor.rating,
        review_count=doctor.review_count,
        expertise_description=doctor.expertise_description
    )

@router.put("/me", response_model=DoctorResponse)
async def update_my_doctor_profile(
    doctor_data: DoctorUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update current user's doctor profile"""
    doctor = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    if not doctor:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor profile not found"
        )
    
    # Update fields
    for field, value in doctor_data.dict(exclude_unset=True).items():
        setattr(doctor, field, value)
    
    db.commit()
    db.refresh(doctor)
    
    return DoctorResponse(
        id=doctor.id,
        user_id=doctor.user_id,
        specialization=doctor.specialization,
        license_number=doctor.license_number,
        years_of_experience=doctor.years_of_experience,
        education=doctor.education,
        certifications=doctor.certifications,
        is_available=doctor.is_available,
        consultation_fee=doctor.consultation_fee,
        profile_image=doctor.profile_image,
        phone_number=doctor.phone_number,
        availability_schedule=doctor.availability_schedule,
        location=doctor.location,
        rating=doctor.rating,
        review_count=doctor.review_count,
        expertise_description=doctor.expertise_description
    )

@router.get("/specialists/{specialization}")
async def get_doctors_by_specialization(
    specialization: Specialization,
    db: Session = Depends(get_db)
):
    """Get all doctors by specialization"""
    doctors = db.query(Doctor).filter(
        Doctor.specialization == specialization,
        Doctor.is_available == True
    ).all()
    
    return {
        "specialization": specialization,
        "doctors": [
            {
                "id": doctor.id,
                "full_name": doctor.user.full_name,
                "years_of_experience": doctor.years_of_experience,
                "consultation_fee": doctor.consultation_fee,
                "education": doctor.education
            }
            for doctor in doctors
        ]
    }

@router.get("/available")
async def get_available_doctors(db: Session = Depends(get_db)):
    """Get all available doctors"""
    doctors = db.query(Doctor).filter(Doctor.is_available == True).all()
    
    return {
        "doctors": [
            {
                "id": doctor.id,
                "full_name": doctor.user.full_name,
                "specialization": doctor.specialization,
                "years_of_experience": doctor.years_of_experience,
                "consultation_fee": doctor.consultation_fee
            }
            for doctor in doctors
        ]
    }

@router.get("/")
async def get_all_doctors(db: Session = Depends(get_db)):
    """Get all doctors"""
    doctors = db.query(Doctor).all()
    
    return [
        {
            "id": doctor.id,
            "name": doctor.user.full_name,
            "email": doctor.user.email,
            "specialty": doctor.specialization.value if doctor.specialization else "General Medicine",
            "experience": f"{doctor.years_of_experience} years" if doctor.years_of_experience else "Not specified",
            "rating": doctor.rating or 4.5,
            "reviews": doctor.review_count or 0,
            "image": doctor.profile_image or "/images/default-doctor.jpg",
            "availability": doctor.availability_schedule or "Contact for availability",
            "location": doctor.location or "Main Hospital",
            "phone": doctor.phone_number or "Contact via email",
            "description": doctor.expertise_description or f"Experienced {doctor.specialization.value if doctor.specialization else 'General Medicine'} specialist",
            "consultation_fee": doctor.consultation_fee,
            "is_available": doctor.is_available,
            "education": doctor.education,
            "certifications": doctor.certifications
        }
        for doctor in doctors
    ]

@router.post("/upload-image")
async def upload_doctor_image(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upload doctor profile image"""
    if current_user.role != UserRole.DOCTOR:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only doctors can upload profile images"
        )
    
    # Check if doctor profile exists (optional - allow upload even without profile)
    doctor = db.query(Doctor).filter(Doctor.user_id == current_user.id).first()
    
    # Validate file type
    if not file.content_type.startswith('image/'):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only image files are allowed"
        )
    
    # Create uploads directory if it doesn't exist
    upload_dir = Path("uploads/doctors")
    upload_dir.mkdir(parents=True, exist_ok=True)
    
    # Generate unique filename
    file_extension = Path(file.filename).suffix
    filename = f"doctor_{current_user.id}_{datetime.now().strftime('%Y%m%d_%H%M%S')}{file_extension}"
    file_path = upload_dir / filename
    
    # Save file
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save image: {str(e)}"
        )
    
    # Update doctor profile with image URL if profile exists
    image_url = f"/uploads/doctors/{filename}"
    if doctor:
        doctor.profile_image = image_url
        db.commit()
    
    return {
        "message": "Image uploaded successfully",
        "image_url": image_url
    }