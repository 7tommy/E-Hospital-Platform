import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Appointments.css';

const Appointments = () => {
  const { isAuthenticated, authToken } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [myAppointments, setMyAppointments] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(true);
  const [hasPatientProfile, setHasPatientProfile] = useState(false);
  const [showPatientForm, setShowPatientForm] = useState(false);
  
  // Patient profile form state
  const [patientForm, setPatientForm] = useState({
    date_of_birth: '',
    gender: '',
    phone_number: '',
    address: '',
    emergency_contact: '',
    blood_type: '',
    allergies: '',
    medical_history: ''
  });

  // Available time slots
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  const checkPatientProfile = useCallback(async () => {
    try {
      const response = await fetch('/api/patients/me', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (response.ok) {
        setHasPatientProfile(true);
      } else if (response.status === 404) {
        setHasPatientProfile(false);
        setShowPatientForm(true);
      }
    } catch (error) {
      console.error('Error checking patient profile:', error);
      setHasPatientProfile(false);
      setShowPatientForm(true);
    }
  }, [authToken]);

  const fetchMyAppointments = useCallback(async () => {
    try {
      const response = await fetch('/api/appointments/my-appointments', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setMyAppointments(data.appointments || []);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  }, [authToken]);

  const fetchDoctors = useCallback(async () => {
    try {
      const response = await fetch('/api/doctors');
      if (response.ok) {
        const data = await response.json();
        setDoctors(data);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      checkPatientProfile();
      fetchDoctors();
      fetchMyAppointments();
    }
  }, [isAuthenticated, checkPatientProfile, fetchMyAppointments, fetchDoctors]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDoctor || !appointmentDate || !appointmentTime) {
      setMessage('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const appointmentDateTime = new Date(`${appointmentDate}T${appointmentTime}`);
      
      // Format date without timezone indicator for backend compatibility
      const formattedDate = appointmentDateTime.toISOString().replace('Z', '');
      
      const response = await fetch('/api/appointments/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          doctor_id: parseInt(selectedDoctor),
          appointment_date: formattedDate,
          symptoms: symptoms,
          notes: notes
        })
      });

      if (response.ok) {
        await response.json();
        setMessage('Appointment booked successfully!');
        setShowBookingForm(false);
        // Reset form
        setSelectedDoctor('');
        setAppointmentDate('');
        setAppointmentTime('');
        setSymptoms('');
        setNotes('');
        // Refresh appointments list
        fetchMyAppointments();
      } else {
        const errorData = await response.json();
        if (response.status === 404 && errorData.detail === 'Patient profile not found') {
          setMessage('Please complete your patient profile first. Click "Create Profile" below.');
          setShowPatientForm(true);
        } else {
          setMessage(errorData.detail || 'Failed to book appointment');
        }
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      setMessage('Failed to book appointment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const createPatientProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/patients/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(patientForm)
      });

      if (response.ok) {
        setMessage('Patient profile created successfully!');
        setHasPatientProfile(true);
        setShowPatientForm(false);
        setShowBookingForm(true);
      } else {
        const errorData = await response.json();
        setMessage(errorData.detail || 'Failed to create patient profile');
      }
    } catch (error) {
      console.error('Error creating patient profile:', error);
      setMessage('Failed to create patient profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      const response = await fetch(`/api/appointments/${appointmentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (response.ok) {
        setMessage('Appointment cancelled successfully!');
        fetchMyAppointments();
      } else {
        setMessage('Failed to cancel appointment');
      }
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      setMessage('Failed to cancel appointment');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SCHEDULED': return 'status-scheduled';
      case 'CONFIRMED': return 'status-confirmed';
      case 'COMPLETED': return 'status-completed';
      case 'CANCELLED': return 'status-cancelled';
      default: return 'status-scheduled';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="appointments-page">
        <div className="container">
          <div className="auth-required">
            <h2>Authentication Required</h2>
            <p>Please log in to book appointments.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="appointments-page">
      <div className="container">
        <div className="appointments-header">
          <h1>Appointments</h1>
          <p>Book and manage your medical appointments</p>
        </div>

        {message && (
          <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <div className="appointments-content">
          {/* Patient Profile Form */}
          {showPatientForm && !hasPatientProfile && (
            <div className="patient-profile-section">
              <div className="section-header">
                <h2>Complete Your Patient Profile</h2>
                <p>Please provide your medical information to book appointments</p>
              </div>
              
              <form onSubmit={createPatientProfile} className="patient-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date_of_birth">Date of Birth *</label>
                    <input
                      type="date"
                      id="date_of_birth"
                      value={patientForm.date_of_birth}
                      onChange={(e) => setPatientForm({...patientForm, date_of_birth: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="gender">Gender *</label>
                    <select
                      id="gender"
                      value={patientForm.gender}
                      onChange={(e) => setPatientForm({...patientForm, gender: e.target.value})}
                      required
                    >
                      <option value="">Select gender...</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone_number">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone_number"
                      value={patientForm.phone_number}
                      onChange={(e) => setPatientForm({...patientForm, phone_number: e.target.value})}
                      placeholder="+1 (555) 123-4567"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="blood_type">Blood Type</label>
                    <select
                      id="blood_type"
                      value={patientForm.blood_type}
                      onChange={(e) => setPatientForm({...patientForm, blood_type: e.target.value})}
                    >
                      <option value="">Select blood type...</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    value={patientForm.address}
                    onChange={(e) => setPatientForm({...patientForm, address: e.target.value})}
                    placeholder="Enter your address..."
                    rows="2"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="emergency_contact">Emergency Contact</label>
                  <input
                    type="text"
                    id="emergency_contact"
                    value={patientForm.emergency_contact}
                    onChange={(e) => setPatientForm({...patientForm, emergency_contact: e.target.value})}
                    placeholder="Name and phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="allergies">Allergies</label>
                  <textarea
                    id="allergies"
                    value={patientForm.allergies}
                    onChange={(e) => setPatientForm({...patientForm, allergies: e.target.value})}
                    placeholder="List any allergies..."
                    rows="2"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="medical_history">Medical History</label>
                  <textarea
                    id="medical_history"
                    value={patientForm.medical_history}
                    onChange={(e) => setPatientForm({...patientForm, medical_history: e.target.value})}
                    placeholder="Any relevant medical history..."
                    rows="3"
                  />
                </div>

                <button 
                  type="submit" 
                  className="book-btn"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Profile...' : 'Create Patient Profile'}
                </button>
              </form>
            </div>
          )}

          {/* Booking Form */}
          <div className="booking-section">
            <div className="section-header">
              <h2>Book New Appointment</h2>
              <button 
                className="toggle-btn"
                onClick={() => setShowBookingForm(!showBookingForm)}
              >
                {showBookingForm ? 'Hide Form' : 'Show Form'}
              </button>
            </div>

            {showBookingForm && (
              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                  <label htmlFor="doctor">Select Doctor *</label>
                  <select
                    id="doctor"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    required
                  >
                    <option value="">Choose a doctor...</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        Dr. {doctor.user?.full_name} - {doctor.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Appointment Date *</label>
                    <input
                      type="date"
                      id="date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      min={today}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="time">Appointment Time *</label>
                    <select
                      id="time"
                      value={appointmentTime}
                      onChange={(e) => setAppointmentTime(e.target.value)}
                      required
                    >
                      <option value="">Select time...</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="symptoms">Symptoms (Optional)</label>
                  <textarea
                    id="symptoms"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Describe your symptoms..."
                    rows="3"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Additional Notes (Optional)</label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any additional information..."
                    rows="2"
                  />
                </div>

                <button 
                  type="submit" 
                  className="book-btn"
                  disabled={isLoading}
                >
                  {isLoading ? 'Booking...' : 'Book Appointment'}
                </button>
              </form>
            )}
          </div>

          {/* My Appointments */}
          <div className="my-appointments-section">
            <h2>My Appointments</h2>
            
            {myAppointments.length === 0 ? (
              <div className="no-appointments">
                <p>You don't have any appointments yet.</p>
              </div>
            ) : (
              <div className="appointments-list">
                {myAppointments.map(appointment => (
                  <div key={appointment.id} className="appointment-card">
                    <div className="appointment-header">
                      <h3>Appointment with Dr. {appointment.doctor_name}</h3>
                      <span className={`status-badge ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                    
                    <div className="appointment-details">
                      <div className="detail-item">
                        <i className="fas fa-calendar"></i>
                        <span>{formatDate(appointment.appointment_date)}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-clock"></i>
                        <span>{formatTime(appointment.appointment_date)}</span>
                      </div>
                      {appointment.symptoms && (
                        <div className="detail-item">
                          <i className="fas fa-notes-medical"></i>
                          <span><strong>Symptoms:</strong> {appointment.symptoms}</span>
                        </div>
                      )}
                      {appointment.notes && (
                        <div className="detail-item">
                          <i className="fas fa-sticky-note"></i>
                          <span><strong>Notes:</strong> {appointment.notes}</span>
                        </div>
                      )}
                    </div>

                    {appointment.status === 'SCHEDULED' && (
                      <div className="appointment-actions">
                        <button
                          className="cancel-btn"
                          onClick={() => cancelAppointment(appointment.id)}
                        >
                          Cancel Appointment
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
