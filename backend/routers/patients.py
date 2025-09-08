from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from backend.database.database import get_db
from backend.database.models import User, Patient, UserRole
from backend.core.security import get_current_user
from backend.schemas.patient import PatientCreate, PatientResponse, PatientUpdate

router = APIRouter()

@router.post("/", response_model=PatientResponse)
async def create_patient_profile(
    patient_data: PatientCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new patient profile"""
    if current_user.role != UserRole.PATIENT:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only patients can create patient profiles"
        )
    
    # Check if patient profile already exists
    existing_patient = db.query(Patient).filter(Patient.user_id == current_user.id).first()
    if existing_patient:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Patient profile already exists"
        )
    
    # Create patient profile
    db_patient = Patient(
        user_id=current_user.id,
        date_of_birth=patient_data.date_of_birth,
        gender=patient_data.gender,
        phone_number=patient_data.phone_number,
        address=patient_data.address,
        emergency_contact=patient_data.emergency_contact,
        blood_type=patient_data.blood_type,
        allergies=patient_data.allergies,
        medical_history=patient_data.medical_history
    )
    
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)
    
    return PatientResponse(
        id=db_patient.id,
        user_id=db_patient.user_id,
        date_of_birth=db_patient.date_of_birth,
        gender=db_patient.gender,
        phone_number=db_patient.phone_number,
        address=db_patient.address,
        emergency_contact=db_patient.emergency_contact,
        blood_type=db_patient.blood_type,
        allergies=db_patient.allergies,
        medical_history=db_patient.medical_history
    )

@router.get("/me", response_model=PatientResponse)
async def get_my_patient_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user's patient profile"""
    patient = db.query(Patient).filter(Patient.user_id == current_user.id).first()
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient profile not found"
        )
    
    return PatientResponse(
        id=patient.id,
        user_id=patient.user_id,
        date_of_birth=patient.date_of_birth,
        gender=patient.gender,
        phone_number=patient.phone_number,
        address=patient.address,
        emergency_contact=patient.emergency_contact,
        blood_type=patient.blood_type,
        allergies=patient.allergies,
        medical_history=patient.medical_history
    )

@router.put("/me", response_model=PatientResponse)
async def update_my_patient_profile(
    patient_data: PatientUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update current user's patient profile"""
    patient = db.query(Patient).filter(Patient.user_id == current_user.id).first()
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient profile not found"
        )
    
    # Update fields
    for field, value in patient_data.dict(exclude_unset=True).items():
        setattr(patient, field, value)
    
    db.commit()
    db.refresh(patient)
    
    return PatientResponse(
        id=patient.id,
        user_id=patient.user_id,
        date_of_birth=patient.date_of_birth,
        gender=patient.gender,
        phone_number=patient.phone_number,
        address=patient.address,
        emergency_contact=patient.emergency_contact,
        blood_type=patient.blood_type,
        allergies=patient.allergies,
        medical_history=patient.medical_history
    ) 