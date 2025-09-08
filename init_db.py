#!/usr/bin/env python3
"""
Database initialization script for E-Hospital Platform
"""

import os
import sys
from datetime import datetime, timedelta
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Add the project root to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from backend.database.database import Base
from backend.database.models import User, Patient, Doctor, UserRole, Specialization
from backend.core.security import get_password_hash
from backend.core.config import settings

def init_database():
    """Initialize the database with tables and sample data"""
    
    print("Initializing E-Hospital Database...")
    
    # Create database engine
    engine = create_engine(settings.DATABASE_URL)
    
    # Create all tables
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    
    # Create session
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    try:
        # Check if sample data already exists
        existing_users = db.query(User).count()
        if existing_users > 0:
            print("Database already contains data. Skipping sample data creation.")
            return
        
        print("Creating sample data...")
        
        # Create sample users and profiles
        create_sample_data(db)
        
        print("Database initialization completed successfully!")
        
    except Exception as e:
        print(f"Error initializing database: {e}")
        db.rollback()
        raise
    finally:
        db.close()

def create_sample_data(db):
    """Create sample users, patients, and doctors"""
    
    # Create admin user
    admin_user = User(
        email="admin@ehospital.com",
        hashed_password=get_password_hash("admin123"),
        full_name="System Administrator",
        role=UserRole.ADMIN,
        is_active=True
    )
    db.add(admin_user)
    
    # Create sample patients
    patients_data = [
        {
            "email": "john.doe@example.com",
            "password": "patient123",
            "full_name": "John Doe",
            "date_of_birth": datetime(1990, 5, 15),
            "gender": "Male",
            "phone_number": "+1234567890",
            "address": "123 Main St, Freetown, Sierra Leone",
            "emergency_contact": "+1234567891",
            "blood_type": "O+",
            "allergies": "Penicillin",
            "medical_history": "Hypertension, Diabetes"
        },
        {
            "email": "jane.smith@example.com",
            "password": "patient123",
            "full_name": "Jane Smith",
            "date_of_birth": datetime(1985, 8, 22),
            "gender": "Female",
            "phone_number": "+1234567892",
            "address": "456 Oak Ave, Freetown, Sierra Leone",
            "emergency_contact": "+1234567893",
            "blood_type": "A+",
            "allergies": "None",
            "medical_history": "Asthma"
        },
        {
            "email": "michael.brown@example.com",
            "password": "patient123",
            "full_name": "Michael Brown",
            "date_of_birth": datetime(1978, 12, 10),
            "gender": "Male",
            "phone_number": "+1234567894",
            "address": "789 Pine Rd, Freetown, Sierra Leone",
            "emergency_contact": "+1234567895",
            "blood_type": "B+",
            "allergies": "Shellfish",
            "medical_history": "Heart condition"
        }
    ]
    
    for patient_data in patients_data:
        user = User(
            email=patient_data["email"],
            hashed_password=get_password_hash(patient_data["password"]),
            full_name=patient_data["full_name"],
            role=UserRole.PATIENT,
            is_active=True
        )
        db.add(user)
        db.flush()  # Get the user ID
        
        patient = Patient(
            user_id=user.id,
            date_of_birth=patient_data["date_of_birth"],
            gender=patient_data["gender"],
            phone_number=patient_data["phone_number"],
            address=patient_data["address"],
            emergency_contact=patient_data["emergency_contact"],
            blood_type=patient_data["blood_type"],
            allergies=patient_data["allergies"],
            medical_history=patient_data["medical_history"]
        )
        db.add(patient)
    
    # Create sample doctors
    doctors_data = [
        {
            "email": "dr.cardiologist@ehospital.com",
            "password": "doctor123",
            "full_name": "Dr. Sarah Johnson",
            "specialization": Specialization.CARDIOLOGY,
            "license_number": "CARD001",
            "years_of_experience": 15,
            "education": "MBBS, MD Cardiology, Harvard Medical School",
            "certifications": "Board Certified Cardiologist, Fellow of American College of Cardiology",
            "consultation_fee": 150.0,
            "profile_image": "/images/Dr_Sarah.JPG",
            "phone_number": "+1 (555) 123-4567",
            "availability_schedule": "Mon-Fri, 9AM-5PM",
            "location": "Main Hospital, Floor 3",
            "expertise_description": "Specialized in interventional cardiology and heart disease prevention."
        },
        {
            "email": "dr.neurologist@ehospital.com",
            "password": "doctor123",
            "full_name": "Dr. Robert Chen",
            "specialization": Specialization.NEUROLOGY,
            "license_number": "NEURO001",
            "years_of_experience": 12,
            "education": "MBBS, MD Neurology, Johns Hopkins University",
            "certifications": "Board Certified Neurologist, American Board of Psychiatry and Neurology",
            "consultation_fee": 180.0,
            "profile_image": "/images/Dr%20chen.png",
            "phone_number": "+1 (555) 234-5678",
            "availability_schedule": "Mon-Thu, 8AM-4PM",
            "location": "Neurology Wing, Floor 2",
            "expertise_description": "Expert in stroke treatment and neurological disorders."
        },
        {
            "email": "dr.dermatologist@ehospital.com",
            "password": "doctor123",
            "full_name": "Dr. Emily Davis",
            "specialization": Specialization.DERMATOLOGY,
            "license_number": "DERM001",
            "years_of_experience": 10,
            "education": "MBBS, MD Dermatology, Stanford University",
            "certifications": "Board Certified Dermatologist, American Board of Dermatology",
            "consultation_fee": 120.0,
            "profile_image": "/images/Dr%20EMily.png",
            "phone_number": "+1 (555) 345-6789",
            "availability_schedule": "Mon-Sat, 10AM-6PM",
            "location": "Children's Wing, Floor 1",
            "expertise_description": "Dedicated to providing compassionate care for children of all ages."
        },
        {
            "email": "dr.pediatrician@ehospital.com",
            "password": "doctor123",
            "full_name": "Dr. David Wilson",
            "specialization": Specialization.PEDIATRICS,
            "license_number": "PED001",
            "years_of_experience": 8,
            "education": "MBBS, MD Pediatrics, University of California",
            "certifications": "Board Certified Pediatrician, American Board of Pediatrics",
            "consultation_fee": 100.0,
            "profile_image": "/images/Dr%20Wilson.png",
            "phone_number": "+1 (555) 456-7890",
            "availability_schedule": "Tue-Fri, 7AM-3PM",
            "location": "Orthopedics Center, Floor 4",
            "expertise_description": "Specialized in sports medicine and joint replacement surgery."
        },
        {
            "email": "dr.psychiatrist@ehospital.com",
            "password": "doctor123",
            "full_name": "Dr. Lisa Anderson",
            "specialization": Specialization.PSYCHIATRY,
            "license_number": "PSYCH001",
            "years_of_experience": 14,
            "education": "MBBS, MD Psychiatry, Yale University",
            "certifications": "Board Certified Psychiatrist, American Board of Psychiatry and Neurology",
            "consultation_fee": 200.0,
            "profile_image": "/images/Dr%20Lisa.jpeg",
            "phone_number": "+1 (555) 567-8901",
            "availability_schedule": "Mon-Wed, Fri, 9AM-5PM",
            "location": "Dermatology Clinic, Floor 1",
            "expertise_description": "Expert in skin cancer detection and cosmetic dermatology."
        },
        {
            "email": "dr.general@ehospital.com",
            "password": "doctor123",
            "full_name": "Dr. James Thompson",
            "specialization": Specialization.GENERAL,
            "license_number": "GEN001",
            "years_of_experience": 20,
            "education": "MBBS, MD Internal Medicine, University of Michigan",
            "certifications": "Board Certified Internal Medicine, American Board of Internal Medicine",
            "consultation_fee": 80.0,
            "profile_image": "/images/MArtinez.png",
            "phone_number": "+1 (555) 890-1234",
            "availability_schedule": "24/7 Emergency",
            "location": "Emergency Department, Ground Floor",
            "expertise_description": "Experienced emergency physician providing critical care."
        }
    ]
    
    for doctor_data in doctors_data:
        user = User(
            email=doctor_data["email"],
            hashed_password=get_password_hash(doctor_data["password"]),
            full_name=doctor_data["full_name"],
            role=UserRole.DOCTOR,
            is_active=True
        )
        db.add(user)
        db.flush()  # Get the user ID
        
        doctor = Doctor(
            user_id=user.id,
            specialization=doctor_data["specialization"],
            license_number=doctor_data["license_number"],
            years_of_experience=doctor_data["years_of_experience"],
            education=doctor_data["education"],
            certifications=doctor_data["certifications"],
            is_available=True,
            consultation_fee=doctor_data["consultation_fee"],
            profile_image=doctor_data.get("profile_image"),
            phone_number=doctor_data.get("phone_number"),
            availability_schedule=doctor_data.get("availability_schedule"),
            location=doctor_data.get("location"),
            expertise_description=doctor_data.get("expertise_description")
        )
        db.add(doctor)
    
    # Commit all changes
    db.commit()
    
    print(f"Created {len(patients_data)} sample patients")
    print(f"Created {len(doctors_data)} sample doctors")
    print("Sample data creation completed!")

def print_credentials():
    """Print sample login credentials"""
    print("\n" + "="*50)
    print("SAMPLE LOGIN CREDENTIALS")
    print("="*50)
    print("Admin:")
    print("  Email: admin@ehospital.com")
    print("  Password: admin123")
    print("\nPatients:")
    print("  Email: john.doe@example.com")
    print("  Password: patient123")
    print("\n  Email: jane.smith@example.com")
    print("  Password: patient123")
    print("\n  Email: michael.brown@example.com")
    print("  Password: patient123")
    print("\nDoctors:")
    print("  Email: dr.cardiologist@ehospital.com")
    print("  Password: doctor123")
    print("\n  Email: dr.neurologist@ehospital.com")
    print("  Password: doctor123")
    print("\n  Email: dr.dermatologist@ehospital.com")
    print("  Password: doctor123")
    print("\n  Email: dr.pediatrician@ehospital.com")
    print("  Password: doctor123")
    print("\n  Email: dr.psychiatrist@ehospital.com")
    print("  Password: doctor123")
    print("\n  Email: dr.general@ehospital.com")
    print("  Password: doctor123")
    print("="*50)

if __name__ == "__main__":
    try:
        init_database()
        print_credentials()
    except Exception as e:
        print(f"Failed to initialize database: {e}")
        sys.exit(1) 