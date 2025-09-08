from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from typing import List
from datetime import datetime, timedelta
import psutil
import os

from backend.database.database import get_db
from backend.database.models import User, Doctor, Patient, Appointment, Admin, UserRole, Specialization
from backend.schemas.admin import (
    AdminCreate, AdminUpdate, AdminResponse, 
    SystemStats, UserReport, AppointmentReport, AdminDoctorCreate
)
from backend.core.security import get_password_hash, verify_password, create_access_token

router = APIRouter(prefix="/admin", tags=["admin"])

def get_system_uptime():
    """Get system uptime"""
    try:
        uptime_seconds = psutil.boot_time()
        uptime = datetime.now() - datetime.fromtimestamp(uptime_seconds)
        days = uptime.days
        hours, remainder = divmod(uptime.seconds, 3600)
        minutes, _ = divmod(remainder, 60)
        return f"{days}d {hours}h {minutes}m"
    except:
        return "Unknown"

@router.get("/stats", response_model=SystemStats)
async def get_system_stats(db: Session = Depends(get_db)):
    """Get system statistics for admin dashboard"""
    try:
        total_users = db.query(User).count()
        total_doctors = db.query(Doctor).count()
        total_patients = db.query(Patient).count()
        total_appointments = db.query(Appointment).count()
        active_appointments = db.query(Appointment).filter(Appointment.status == "confirmed").count()
        completed_appointments = db.query(Appointment).filter(Appointment.status == "completed").count()
        
        return SystemStats(
            total_users=total_users,
            total_doctors=total_doctors,
            total_patients=total_patients,
            total_appointments=total_appointments,
            active_appointments=active_appointments,
            completed_appointments=completed_appointments,
            system_uptime=get_system_uptime()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching system stats: {str(e)}")

@router.get("/users", response_model=List[UserReport])
async def get_users_report(db: Session = Depends(get_db)):
    """Get all users report for admin dashboard"""
    try:
        users = db.query(User).all()
        user_reports = []
        
        for user in users:
            user_reports.append(UserReport(
                user_id=user.id,
                username=user.full_name,
                email=user.email,
                role=user.role,
                created_at=user.created_at,
                last_login=getattr(user, 'last_login', None),
                is_active=user.is_active
            ))
        
        return user_reports
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching users report: {str(e)}")

@router.get("/appointments", response_model=List[AppointmentReport])
async def get_appointments_report(db: Session = Depends(get_db)):
    """Get all appointments report for admin dashboard"""
    try:
        appointments = db.query(Appointment).all()
        appointment_reports = []
        
        for appointment in appointments:
            patient = db.query(Patient).filter(Patient.id == appointment.patient_id).first()
            doctor = db.query(Doctor).filter(Doctor.id == appointment.doctor_id).first()
            
            # Get patient name from user
            patient_name = "Unknown"
            if patient and patient.user:
                patient_name = patient.user.full_name
            
            # Get doctor name from user
            doctor_name = "Unknown"
            if doctor and doctor.user:
                doctor_name = doctor.user.full_name
            
            appointment_reports.append(AppointmentReport(
                appointment_id=appointment.id,
                patient_name=patient_name,
                doctor_name=doctor_name,
                appointment_date=appointment.appointment_date,
                status=appointment.status,
                created_at=appointment.created_at
            ))
        
        return appointment_reports
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching appointments report: {str(e)}")

@router.post("/users/{user_id}/deactivate")
async def deactivate_user(user_id: int, db: Session = Depends(get_db)):
    """Deactivate a user account"""
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        user.is_active = False
        db.commit()
        return {"message": "User deactivated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deactivating user: {str(e)}")

@router.post("/users/{user_id}/activate")
async def activate_user(user_id: int, db: Session = Depends(get_db)):
    """Activate a user account"""
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        user.is_active = True
        db.commit()
        return {"message": "User activated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error activating user: {str(e)}")

@router.delete("/users/{user_id}")
async def delete_user(user_id: int, db: Session = Depends(get_db)):
    """Delete a user account"""
    try:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        db.delete(user)
        db.commit()
        return {"message": "User deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting user: {str(e)}")

@router.get("/recent-activity")
async def get_recent_activity(db: Session = Depends(get_db)):
    """Get recent system activity"""
    try:
        # Get recent appointments
        recent_appointments = db.query(Appointment).order_by(desc(Appointment.created_at)).limit(10).all()
        
        # Get recent user registrations
        recent_users = db.query(User).order_by(desc(User.created_at)).limit(10).all()
        
        activity = []
        
        for appointment in recent_appointments:
            activity.append({
                "type": "appointment",
                "action": f"New appointment created",
                "timestamp": appointment.created_at,
                "details": f"Appointment ID: {appointment.id}"
            })
        
        for user in recent_users:
            activity.append({
                "type": "user",
                "action": f"New {user.role} registered",
                "timestamp": user.created_at,
                "details": f"User: {user.full_name}"
            })
        
        # Sort by timestamp
        activity.sort(key=lambda x: x["timestamp"], reverse=True)
        return activity[:20]  # Return top 20 activities
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching recent activity: {str(e)}")

# Doctor Registration and Management (Admin Only)
@router.post("/register-doctor", response_model=dict)
async def register_doctor(doctor_data: AdminDoctorCreate, db: Session = Depends(get_db)):
    """Register a new doctor (admin only)"""
    try:
        # Check if user with email already exists
        existing_user = db.query(User).filter(User.email == doctor_data.email).first()
        if existing_user:
            raise HTTPException(
                status_code=400, 
                detail="User with this email already exists"
            )
        
        # Check if doctor with license number already exists
        existing_doctor = db.query(Doctor).filter(Doctor.license_number == doctor_data.license_number).first()
        if existing_doctor:
            raise HTTPException(
                status_code=400, 
                detail="Doctor with this license number already exists"
            )
        
        # Create user account
        user = User(
            email=doctor_data.email,
            hashed_password=get_password_hash(doctor_data.password),
            full_name=doctor_data.name,
            role=UserRole.DOCTOR,
            is_active=True
        )
        db.add(user)
        db.flush()  # Get the user ID
        
        # Create doctor profile
        doctor = Doctor(
            user_id=user.id,
            specialization=doctor_data.specialty,
            license_number=doctor_data.license_number,
            years_of_experience=doctor_data.experience,
            education=doctor_data.education or "",
            certifications=doctor_data.certifications or "",
            is_available=True,
            consultation_fee=doctor_data.consultation_fee,
            phone_number=doctor_data.phone_number or "",
            availability_schedule=doctor_data.availability or "",
            location=doctor_data.location or "",
            expertise_description=doctor_data.description or ""
        )
        db.add(doctor)
        db.commit()
        
        return {
            "message": "Doctor registered successfully",
            "doctor_id": doctor.id,
            "user_id": user.id,
            "email": user.email,
            "name": user.full_name
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error registering doctor: {str(e)}")

@router.get("/pending-doctors", response_model=List[dict])
async def get_pending_doctors(db: Session = Depends(get_db)):
    """Get list of doctors pending approval"""
    try:
        # Get doctors who haven't been fully set up
        doctors = db.query(Doctor).join(User).filter(
            User.role == UserRole.DOCTOR,
            User.is_active == True
        ).all()
        
        pending_doctors = []
        for doctor in doctors:
            pending_doctors.append({
                "id": doctor.id,
                "user_id": doctor.user_id,
                "name": doctor.user.full_name,
                "email": doctor.user.email,
                "specialization": doctor.specialization,
                "license_number": doctor.license_number,
                "years_of_experience": doctor.years_of_experience,
                "is_available": doctor.is_available,
                "created_at": doctor.created_at,
                "profile_complete": bool(doctor.profile_image and doctor.phone_number and doctor.location)
            })
        
        return pending_doctors
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching pending doctors: {str(e)}")

@router.post("/approve-doctor/{doctor_id}")
async def approve_doctor(doctor_id: int, db: Session = Depends(get_db)):
    """Approve a doctor account"""
    try:
        doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
        if not doctor:
            raise HTTPException(status_code=404, detail="Doctor not found")
        
        doctor.is_available = True
        doctor.user.is_active = True
        db.commit()
        
        return {"message": "Doctor approved successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error approving doctor: {str(e)}")

@router.post("/reject-doctor/{doctor_id}")
async def reject_doctor(doctor_id: int, db: Session = Depends(get_db)):
    """Reject a doctor account"""
    try:
        doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
        if not doctor:
            raise HTTPException(status_code=404, detail="Doctor not found")
        
        # Deactivate the user account
        doctor.user.is_active = False
        doctor.is_available = False
        db.commit()
        
        return {"message": "Doctor rejected successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error rejecting doctor: {str(e)}")
