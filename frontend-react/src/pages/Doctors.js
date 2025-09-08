import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import FuturisticLoader from '../components/FuturisticLoader';
import axios from 'axios';
import './Doctors.css';

const Doctors = () => {
  const navigate = useNavigate();
  const { isAuthenticated, currentUser } = useAuth();
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDoctors = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('/doctors/');
      setDoctors(response.data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching doctors:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  // Fallback doctors data in case API fails
  const fallbackDoctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      experience: "15 years",
      rating: 4.8,
      reviews: 127,
      image: "/images/Dr_Sarah.JPG",
      availability: "Mon-Fri, 9AM-5PM",
      location: "Main Hospital, Floor 3",
      phone: "+1 (555) 123-4567",
      email: "dr.sarah.johnson@ehospital.com",
      description: "Specialized in interventional cardiology and heart disease prevention."
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurology",
      experience: "12 years",
      rating: 4.9,
      reviews: 89,
      image: "/images/Dr chen.png",
      availability: "Mon-Thu, 8AM-4PM",
      location: "Neurology Wing, Floor 2",
      phone: "+1 (555) 234-5678",
      email: "dr.michael.chen@ehospital.com",
      description: "Expert in stroke treatment and neurological disorders."
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrics",
      experience: "8 years",
      rating: 4.7,
      reviews: 156,
      image: "/images/Dr EMily.png",
      availability: "Mon-Sat, 10AM-6PM",
      location: "Children's Wing, Floor 1",
      phone: "+1 (555) 345-6789",
      email: "dr.emily.rodriguez@ehospital.com",
      description: "Dedicated to providing compassionate care for children of all ages."
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Orthopedics",
      experience: "20 years",
      rating: 4.6,
      reviews: 203,
      image: "/images/Dr Wilson.png",
      availability: "Tue-Fri, 7AM-3PM",
      location: "Orthopedics Center, Floor 4",
      phone: "+1 (555) 456-7890",
      email: "dr.james.wilson@ehospital.com",
      description: "Specialized in sports medicine and joint replacement surgery."
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Dermatology",
      experience: "10 years",
      rating: 4.9,
      reviews: 94,
      image: "/images/Dr Lisa.jpeg",
      availability: "Mon-Wed, Fri, 9AM-5PM",
      location: "Dermatology Clinic, Floor 1",
      phone: "+1 (555) 567-8901",
      email: "dr.lisa.thompson@ehospital.com",
      description: "Expert in skin cancer detection and cosmetic dermatology."
    },
    {
      id: 6,
      name: "Dr. Robert Kim",
      specialty: "Oncology",
      experience: "18 years",
      rating: 4.8,
      reviews: 167,
      image: "/images/Dr chen.png",
      availability: "Mon-Fri, 8AM-6PM",
      location: "Cancer Center, Floor 5",
      phone: "+1 (555) 678-9012",
      email: "dr.robert.kim@ehospital.com",
      description: "Leading specialist in cancer treatment and research."
    },
    {
      id: 7,
      name: "Dr. Amanda Foster",
      specialty: "Psychiatry",
      experience: "11 years",
      rating: 4.7,
      reviews: 78,
      image: "/images/Dr_Amanda.png",
      availability: "Mon-Thu, 10AM-7PM",
      location: "Mental Health Center, Floor 2",
      phone: "+1 (555) 789-0123",
      email: "dr.amanda.foster@ehospital.com",
      description: "Specialized in anxiety, depression, and trauma therapy."
    },
    {
      id: 8,
      name: "Dr. David Martinez",
      specialty: "Emergency Medicine",
      experience: "14 years",
      rating: 4.5,
      reviews: 234,
      image: "/images/MArtinez.png",
      availability: "24/7 Emergency",
      location: "Emergency Department, Ground Floor",
      phone: "+1 (555) 890-1234",
      email: "dr.david.martinez@ehospital.com",
      description: "Experienced emergency physician providing critical care."
    }
  ];

  // Use fallback data if API fails
  const displayDoctors = error ? fallbackDoctors : doctors;

  // Get unique specialties from doctors data
  const specialties = ['all', ...new Set(displayDoctors.map(doctor => doctor.specialty))];

  const filteredDoctors = selectedSpecialty === 'all' 
    ? displayDoctors 
    : displayDoctors.filter(doctor => doctor.specialty === selectedSpecialty);

  if (loading) {
    return (
      <div className="doctors-page">
        <div className="container">
          <div className="text-center mt-5">
            <FuturisticLoader size="large" text="Loading Medical Specialists..." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="doctors-page">
      <div className="container">
        {/* Header Section */}
        <div className="doctors-header text-center mb-5">
          <h1 className="doctors-title">Our Medical Specialists</h1>
          <p className="doctors-subtitle">
            Meet our team of experienced and dedicated healthcare professionals
          </p>
          {error && (
            <div className="alert alert-warning mt-3">
              <i className="fas fa-exclamation-triangle"></i>
              Showing sample data due to connection issues. Please refresh to try again.
            </div>
          )}
        </div>

        {/* Filter Section */}
        <div className="filter-section mb-4">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="specialty-filter">
                <label htmlFor="specialty-select" className="filter-label">Filter by Specialty:</label>
                <select 
                  id="specialty-select"
                  value={selectedSpecialty} 
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="form-select"
                >
                  {specialties.map(specialty => (
                    <option key={specialty} value={specialty}>
                      {specialty === 'all' ? 'All Specialties' : specialty}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="doctors-grid">
          <div className="row">
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} className="col-lg-6 col-xl-4 mb-4">
                <div className="doctor-card">
                  <div className="doctor-image">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name} 
                    />
                    <div className="specialty-badge">{doctor.specialty}</div>
                  </div>
                  
                  <div className="doctor-info">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    <p className="doctor-experience">{doctor.experience} of experience</p>
                    
                    <div className="doctor-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <i 
                            key={i} 
                            className={`fas fa-star ${i < Math.floor(doctor.rating) ? 'filled' : ''}`}
                          ></i>
                        ))}
                      </div>
                      <span className="rating-text">{doctor.rating} ({doctor.reviews} reviews)</span>
                    </div>
                    
                    <p className="doctor-description">{doctor.description}</p>
                    
                    <div className="doctor-details">
                      <div className="detail-item">
                        <i className="fas fa-clock"></i>
                        <span>{doctor.availability}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{doctor.location}</span>
                      </div>
                    </div>
                    
                    <div className="doctor-contact">
                      <div className="contact-item">
                        <i className="fas fa-phone"></i>
                        <span>{doctor.phone}</span>
                      </div>
                      <div className="contact-item">
                        <i className="fas fa-envelope"></i>
                        <span>{doctor.email}</span>
                      </div>
                    </div>
                    
                    {/* Only show Book Appointment button if user is not a doctor */}
                    {currentUser?.role !== 'doctor' && (
                      <button 
                        className="book-appointment-btn"
                        onClick={() => {
                          if (isAuthenticated) {
                            navigate('/appointments');
                          } else {
                            navigate('/login');
                          }
                        }}
                      >
                        <i className="fas fa-calendar-plus"></i>
                        Book Appointment
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* No Results Message */}
        {filteredDoctors.length === 0 && (
          <div className="text-center mt-5">
            <div className="no-results">
              <i className="fas fa-search"></i>
              <h3>No doctors found</h3>
              <p>Try selecting a different specialty or contact us for assistance.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
