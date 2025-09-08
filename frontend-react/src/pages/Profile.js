import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import FuturisticLoader from '../components/FuturisticLoader';
import './Profile.css';

const Profile = () => {
  const { currentUser, authToken } = useAuth();
  const [formData, setFormData] = useState({
    date_of_birth: '',
    gender: '',
    phone_number: '',
    blood_type: '',
    address: '',
    emergency_contact: '',
    allergies: '',
    medical_history: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await axios.get('/patients/me');
      const profileData = response.data;
      
      setFormData({
        date_of_birth: profileData.date_of_birth ? profileData.date_of_birth.split('T')[0] : '',
        gender: profileData.gender || '',
        phone_number: profileData.phone_number || '',
        blood_type: profileData.blood_type || '',
        address: profileData.address || '',
        emergency_contact: profileData.emergency_contact || '',
        allergies: profileData.allergies || '',
        medical_history: profileData.medical_history || ''
      });
    } catch (error) {
      console.error('Error loading profile:', error);
      // Don't set error message for loading failures, just log them
      // This is expected if the user doesn't have a profile yet
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Check if user is logged in
    if (!authToken) {
      setMessage('Please log in to save your profile');
      setLoading(false);
      return;
    }

    // Check if user is a patient
    if (currentUser?.role !== 'patient') {
      setMessage('Only patients can create patient profiles');
      setLoading(false);
      return;
    }

    // Validate required fields
    if (!formData.date_of_birth || !formData.gender) {
      setMessage('Please fill in all required fields (Date of Birth and Gender)');
      setLoading(false);
      return;
    }

    try {
      // Prepare data for submission
      const submitData = {
        ...formData,
        date_of_birth: formData.date_of_birth ? new Date(formData.date_of_birth).toISOString() : null
      };

      // First try to update existing profile
      try {
        await axios.put('/patients/me', submitData);
        setMessage('Profile updated successfully!');
      } catch (updateError) {
        // If profile doesn't exist (404), create new one
        if (updateError.response?.status === 404) {
          await axios.post('/patients/', submitData);
          setMessage('Profile created successfully!');
        } else {
          throw updateError;
        }
      }
    } catch (error) {
      console.error('Profile save error:', error);
      let errorMessage = 'Failed to save profile';
      
      if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Check if user is a patient
  if (currentUser && currentUser.role !== 'patient') {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="alert alert-warning text-center">
                <h4>Access Restricted</h4>
                <p>Only patients can access the patient profile page. You are logged in as a {currentUser.role}.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="display-5 fw-bold">Patient Profile</h2>
            <p className="lead">Manage your personal and medical information</p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-body p-4">
                {message && (
                  <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-danger'}`}>
                    {message}
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="date_of_birth" className="form-label">Date of Birth</label>
                      <input
                        type="date"
                        className="form-control"
                        id="date_of_birth"
                        name="date_of_birth"
                        value={formData.date_of_birth}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="gender" className="form-label">Gender</label>
                      <select
                        className="form-select"
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="phone_number" className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control"
                        id="phone_number"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="blood_type" className="form-label">Blood Type</label>
                      <select
                        className="form-select"
                        id="blood_type"
                        name="blood_type"
                        value={formData.blood_type}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select blood type</option>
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
                  
                  <div className="mb-3">
                    <label htmlFor="address" className="form-label">Address</label>
                    <textarea
                      className="form-control"
                      id="address"
                      name="address"
                      rows="2"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="emergency_contact" className="form-label">Emergency Contact</label>
                    <input
                      type="tel"
                      className="form-control"
                      id="emergency_contact"
                      name="emergency_contact"
                      value={formData.emergency_contact}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="allergies" className="form-label">Allergies</label>
                    <textarea
                      className="form-control"
                      id="allergies"
                      name="allergies"
                      rows="2"
                      placeholder="List any allergies (e.g., Penicillin, Peanuts)"
                      value={formData.allergies}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="medical_history" className="form-label">Medical History</label>
                    <textarea
                      className="form-control"
                      id="medical_history"
                      name="medical_history"
                      rows="3"
                      placeholder="Previous conditions, surgeries, etc."
                      value={formData.medical_history}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <FuturisticLoader size="small" text="" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save me-2"></i>Save Profile
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
