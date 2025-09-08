# E-Hospital Platform API Documentation

## Overview

The E-Hospital Platform provides a comprehensive REST API for healthcare automation, including AI-powered diagnosis, appointment booking, and patient management. This documentation covers all available endpoints and their usage.

## Base URL

```
http://localhost:8000/api
```

## Authentication

The API uses JWT (JSON Web Token) authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
    "email": "user@example.com",
    "password": "securepassword",
    "full_name": "John Doe",
    "role": "patient"
}
```

**Response:**
```json
{
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "patient",
    "is_active": true
}
```

#### POST /auth/login
Login and receive JWT token.

**Request Body (form-data):**
```
username=user@example.com&password=securepassword
```

**Response:**
```json
{
    "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
    "token_type": "bearer",
    "user_id": 1,
    "email": "user@example.com",
    "role": "patient"
}
```

#### GET /auth/me
Get current user information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
    "id": 1,
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "patient",
    "is_active": true
}
```

### AI Diagnosis

#### POST /ai/analyze-symptoms
Analyze patient symptoms using AI.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "symptoms": "I have been experiencing chest pain and shortness of breath for the past 2 days"
}
```

**Response:**
```json
{
    "symptoms": "I have been experiencing chest pain and shortness of breath for the past 2 days",
    "ai_diagnosis": "Based on your symptoms, you may be experiencing cardiovascular issues...",
    "confidence_score": 0.85,
    "recommended_specialist": "cardiology",
    "urgency_level": "high",
    "similar_cases": [
        {
            "case": "chest pain, shortness of breath, fatigue - Cardiovascular issues",
            "specialization": "cardiology",
            "urgency": "high"
        }
    ],
    "timestamp": "2024-01-15T10:30:00Z"
}
```

#### GET /ai/diagnosis-history
Get AI diagnosis history for the current patient.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
    "diagnoses": [
        {
            "id": 1,
            "symptoms": "Chest pain and shortness of breath",
            "ai_diagnosis": "Possible cardiovascular issues...",
            "confidence_score": 0.85,
            "recommended_specialist": "cardiology",
            "created_at": "2024-01-15T10:30:00Z"
        }
    ]
}
```

### Patients

#### POST /patients/
Create a patient profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "date_of_birth": "1990-05-15T00:00:00Z",
    "gender": "Male",
    "phone_number": "+1234567890",
    "address": "123 Main St, Freetown, Sierra Leone",
    "emergency_contact": "+1234567891",
    "blood_type": "O+",
    "allergies": "Penicillin",
    "medical_history": "Hypertension, Diabetes"
}
```

**Response:**
```json
{
    "id": 1,
    "user_id": 1,
    "date_of_birth": "1990-05-15T00:00:00Z",
    "gender": "Male",
    "phone_number": "+1234567890",
    "address": "123 Main St, Freetown, Sierra Leone",
    "emergency_contact": "+1234567891",
    "blood_type": "O+",
    "allergies": "Penicillin",
    "medical_history": "Hypertension, Diabetes"
}
```

#### GET /patients/me
Get current user's patient profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### PUT /patients/me
Update current user's patient profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "phone_number": "+1234567899",
    "address": "456 New St, Freetown, Sierra Leone"
}
```

### Doctors

#### POST /doctors/
Create a doctor profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "specialization": "cardiology",
    "license_number": "CARD001",
    "years_of_experience": 15,
    "education": "MBBS, MD Cardiology, Harvard Medical School",
    "certifications": "Board Certified Cardiologist",
    "consultation_fee": 150.0
}
```

#### GET /doctors/me
Get current user's doctor profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

#### PUT /doctors/me
Update current user's doctor profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

#### GET /doctors/specialists/{specialization}
Get doctors by specialization.

**Response:**
```json
{
    "specialization": "cardiology",
    "doctors": [
        {
            "id": 1,
            "full_name": "Dr. Sarah Johnson",
            "years_of_experience": 15,
            "consultation_fee": 150.0,
            "education": "MBBS, MD Cardiology, Harvard Medical School"
        }
    ]
}
```

#### GET /doctors/available
Get all available doctors.

**Response:**
```json
{
    "doctors": [
        {
            "id": 1,
            "full_name": "Dr. Sarah Johnson",
            "specialization": "cardiology",
            "years_of_experience": 15,
            "consultation_fee": 150.0
        }
    ]
}
```

### Appointments

#### POST /appointments/
Create a new appointment.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "doctor_id": 1,
    "appointment_date": "2024-01-20T14:00:00Z",
    "symptoms": "Chest pain and shortness of breath",
    "notes": "Patient reports symptoms for 2 days"
}
```

**Response:**
```json
{
    "id": 1,
    "patient_id": 1,
    "doctor_id": 1,
    "appointment_date": "2024-01-20T14:00:00Z",
    "status": "scheduled",
    "symptoms": "Chest pain and shortness of breath",
    "notes": "Patient reports symptoms for 2 days"
}
```

#### GET /appointments/my-appointments
Get current user's appointments.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
    "appointments": [
        {
            "id": 1,
            "appointment_date": "2024-01-20T14:00:00Z",
            "status": "scheduled",
            "symptoms": "Chest pain and shortness of breath",
            "notes": "Patient reports symptoms for 2 days",
            "patient_name": "John Doe",
            "doctor_name": "Dr. Sarah Johnson"
        }
    ]
}
```

#### PUT /appointments/{appointment_id}/status
Update appointment status (doctors only).

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
    "status": "confirmed",
    "notes": "Appointment confirmed, patient should arrive 15 minutes early"
}
```

#### DELETE /appointments/{appointment_id}
Cancel an appointment.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
    "message": "Appointment cancelled successfully"
}
```

## Data Models

### User Roles
- `admin`: System administrator
- `doctor`: Healthcare professional
- `patient`: Patient user
- `nurse`: Nursing staff

### Specializations
- `cardiology`: Heart and cardiovascular system
- `dermatology`: Skin conditions
- `endocrinology`: Hormone and metabolism disorders
- `gastroenterology`: Digestive system
- `neurology`: Nervous system
- `oncology`: Cancer treatment
- `orthopedics`: Bones and joints
- `pediatrics`: Children's health
- `psychiatry`: Mental health
- `radiology`: Medical imaging
- `surgery`: Surgical procedures
- `emergency`: Emergency medicine
- `general`: General medicine

### Appointment Status
- `scheduled`: Appointment is scheduled
- `confirmed`: Appointment is confirmed
- `completed`: Appointment is completed
- `cancelled`: Appointment is cancelled

## Error Responses

### 400 Bad Request
```json
{
    "detail": "Validation error message"
}
```

### 401 Unauthorized
```json
{
    "detail": "Could not validate credentials"
}
```

### 403 Forbidden
```json
{
    "detail": "Access denied"
}
```

### 404 Not Found
```json
{
    "detail": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
    "detail": "Internal server error"
}
```

## Rate Limiting

The API implements rate limiting to prevent abuse:
- 100 requests per minute per IP address
- 1000 requests per hour per authenticated user

## Security Features

1. **JWT Authentication**: Secure token-based authentication
2. **Password Hashing**: Bcrypt password hashing
3. **AES Encryption**: Sensitive data encryption
4. **CORS Protection**: Cross-origin resource sharing protection
5. **Input Validation**: Comprehensive input validation and sanitization

## Testing

You can test the API using tools like:
- Postman
- curl
- Insomnia
- Thunder Client (VS Code extension)

### Example curl commands

**Login:**
```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=john.doe@example.com&password=patient123"
```

**Get user info:**
```bash
curl -X GET "http://localhost:8000/api/auth/me" \
  -H "Authorization: Bearer <your_jwt_token>"
```

**Analyze symptoms:**
```bash
curl -X POST "http://localhost:8000/api/ai/analyze-symptoms" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{"symptoms": "Chest pain and shortness of breath"}'
```

## Support

For technical support or questions about the API, please contact:
- Email: support@ehospital.com
- Documentation: https://docs.ehospital.com
- GitHub Issues: https://github.com/ehospital/platform/issues 