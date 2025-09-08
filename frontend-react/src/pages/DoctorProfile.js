import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import FuturisticLoader from '../components/FuturisticLoader';
import './DoctorProfile.css';

const DoctorProfile = () => {
  const { currentUser, authToken } = useAuth();
  const [doctorProfile, setDoctorProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    specialization: '',
    license_number: '',
    years_of_experience: '',
    education: '',
    certifications: '',
    consultation_fee: '',
    phone_number: '',
    availability_schedule: '',
    location: '',
    expertise_description: '',
    is_available: true
  });

  const loadDoctorProfile = useCallback(async () => {
    try {
      const response = await fetch('/api/doctors/me', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setDoctorProfile(data);
        setFormData({
          specialization: data.specialization || '',
          license_number: data.license_number || '',
          years_of_experience: data.years_of_experience || '',
          education: data.education || '',
          certifications: data.certifications || '',
          consultation_fee: data.consultation_fee || '',
          phone_number: data.phone_number || '',
          availability_schedule: data.availability_schedule || '',
          location: data.location || '',
          expertise_description: data.expertise_description || '',
          is_available: data.is_available
        });
        if (data.profile_image) {
          setImagePreview(data.profile_image);
        }
      } else if (response.status === 404) {
        setMessage('Doctor profile not found. Please create your profile.');
      }
    } catch (error) {
      console.error('Error loading doctor profile:', error);
      setMessage('Failed to load doctor profile.');
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    if (currentUser) {
      loadDoctorProfile();
    }
  }, [currentUser, loadDoctorProfile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // If doctorProfile exists, update it; otherwise create new profile
      const method = doctorProfile ? 'PUT' : 'POST';
              const url = doctorProfile ? '/api/doctors/me' : '/api/doctors/';
      
      // Prepare the data for the backend
      const requestData = {
        ...formData,
        years_of_experience: formData.years_of_experience ? parseInt(formData.years_of_experience) : null,
        consultation_fee: formData.consultation_fee ? parseFloat(formData.consultation_fee) : null
      };

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(requestData)
      });

      if (response.ok) {
        const profileData = await response.json();
        setDoctorProfile(profileData);
        setEditing(false);
        setMessage(doctorProfile ? 'Profile updated successfully!' : 'Profile created successfully!');
      } else {
        const errorData = await response.json();
        setMessage(errorData.detail || `Failed to ${doctorProfile ? 'update' : 'create'} profile`);
      }
    } catch (error) {
      console.error(`Error ${doctorProfile ? 'updating' : 'creating'} profile:`, error);
      setMessage(`Failed to ${doctorProfile ? 'update' : 'create'} profile. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image file.');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);

    // Upload to server
    setUploadingImage(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/doctors/upload-image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setMessage('Image uploaded successfully!');
        // Update the preview with the server URL
        setImagePreview(data.image_url);
        // Update form data with the uploaded image URL
        setFormData(prev => ({
          ...prev,
          profile_image: data.image_url
        }));
      } else {
        const errorData = await response.json();
        setMessage(errorData.detail || 'Failed to upload image');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      setMessage('Failed to upload image. Please try again.');
    } finally {
      setUploadingImage(false);
    }
  };

  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };

  const specializations = [
    'cardiology', 'dermatology', 'endocrinology', 'gastroenterology',
    'neurology', 'oncology', 'orthopedics', 'pediatrics', 'psychiatry',
    'radiology', 'surgery', 'emergency', 'general'
  ];

  if (loading) {
    return (
      <div className="doctor-profile-page">
        <div className="container">
          <div className="text-center py-5">
            <FuturisticLoader size="large" text="Loading Profile..." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>Doctor Profile</h1>
          <p>Manage your professional information and settings</p>
        </div>

        {message && (
          <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <div className="profile-content">
          {/* User Information */}
          <div className="profile-section">
            <div className="section-header">
              <h2>Personal Information</h2>
            </div>
            <div className="info-card">
              <div className="info-item">
                <label>Full Name:</label>
                <span>{currentUser?.full_name}</span>
              </div>
              <div className="info-item">
                <label>Email:</label>
                <span>{currentUser?.email}</span>
              </div>
              <div className="info-item">
                <label>Role:</label>
                <span className="role-badge">Doctor</span>
              </div>
            </div>
          </div>

          {/* Doctor Profile */}
          {doctorProfile ? (
            <div className="profile-section">
              <div className="section-header">
                <h2>Professional Information</h2>
                <button
                  className="edit-btn"
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              {editing ? (
                <form onSubmit={handleSubmit} className="profile-form">
                  {/* Profile Image Upload Section */}
                  <div className="image-upload-section">
                    <div className="image-preview-container">
                      {imagePreview ? (
                        <img 
                          src={imagePreview} 
                          alt="Profile Preview" 
                          className="profile-image-preview"
                        />
                      ) : (
                        <div className="image-placeholder">
                          <i className="fas fa-user-md"></i>
                          <span>No Image</span>
                        </div>
                      )}
                    </div>
                    <div className="image-upload-controls">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                      />
                      <button
                        type="button"
                        className="upload-image-btn"
                        onClick={triggerImageUpload}
                        disabled={uploadingImage}
                      >
                        {uploadingImage ? (
                          <><i className="fas fa-spinner fa-spin"></i> Uploading...</>
                        ) : (
                          <><i className="fas fa-camera"></i> {imagePreview ? 'Change Image' : 'Upload Image'}</>
                        )}
                      </button>
                      <p className="image-help-text">Upload a professional photo for your profile</p>
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="form-section">
                    <h3>Basic Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="specialization">Specialization *</label>
                        <select
                          id="specialization"
                          name="specialization"
                          value={formData.specialization}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select specialization...</option>
                          {specializations.map(spec => (
                            <option key={spec} value={spec}>
                              {spec.charAt(0).toUpperCase() + spec.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label htmlFor="license_number">License Number *</label>
                        <input
                          type="text"
                          id="license_number"
                          name="license_number"
                          value={formData.license_number}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="years_of_experience">Years of Experience</label>
                        <input
                          type="number"
                          id="years_of_experience"
                          name="years_of_experience"
                          value={formData.years_of_experience}
                          onChange={handleInputChange}
                          min="0"
                          max="50"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="consultation_fee">Consultation Fee ($)</label>
                        <input
                          type="number"
                          id="consultation_fee"
                          name="consultation_fee"
                          value={formData.consultation_fee}
                          onChange={handleInputChange}
                          min="0"
                          step="0.01"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact & Availability */}
                  <div className="form-section">
                    <h3>Contact & Availability</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone_number">Phone Number</label>
                        <input
                          type="tel"
                          id="phone_number"
                          name="phone_number"
                          value={formData.phone_number}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="availability_schedule">Availability Schedule</label>
                        <input
                          type="text"
                          id="availability_schedule"
                          name="availability_schedule"
                          value={formData.availability_schedule}
                          onChange={handleInputChange}
                          placeholder="e.g., Mon-Fri, 9AM-5PM"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="location">Location/Office</label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., Main Hospital, Floor 3"
                      />
                    </div>
                  </div>

                  {/* Professional Details */}
                  <div className="form-section">
                    <h3>Professional Details</h3>
                    <div className="form-group">
                      <label htmlFor="expertise_description">Expertise Description</label>
                      <textarea
                        id="expertise_description"
                        name="expertise_description"
                        value={formData.expertise_description}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g., Specialized in interventional cardiology and heart disease prevention"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="education">Education</label>
                      <textarea
                        id="education"
                        name="education"
                        value={formData.education}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g., MBBS, MD Cardiology, Harvard Medical School"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="certifications">Certifications</label>
                      <textarea
                        id="certifications"
                        name="certifications"
                        value={formData.certifications}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g., Board Certified Cardiologist, Fellow of American College of Cardiology"
                      />
                    </div>
                  </div>

                  {/* Availability Status */}
                  <div className="form-section">
                    <h3>Availability Status</h3>
                    <div className="form-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="is_available"
                          checked={formData.is_available}
                          onChange={handleInputChange}
                        />
                        Available for appointments
                      </label>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="save-btn" disabled={loading}>
                      {loading ? 'Saving...' : (doctorProfile ? 'Save Changes' : 'Create Profile')}
                    </button>
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="doctor-profile-display">
                  {/* Profile Image */}
                  {doctorProfile.profile_image && (
                    <div className="profile-image-section">
                      <img 
                        src={doctorProfile.profile_image}
                        alt="Doctor Profile"
                        className="doctor-profile-image"
                      />
                    </div>
                  )}
                  
                  <div className="info-card">
                    <div className="info-item">
                      <label>Specialization:</label>
                      <span className="specialization-badge">{doctorProfile.specialization}</span>
                    </div>
                    <div className="info-item">
                      <label>License Number:</label>
                      <span>{doctorProfile.license_number}</span>
                    </div>
                    <div className="info-item">
                      <label>Years of Experience:</label>
                      <span>{doctorProfile.years_of_experience} years</span>
                    </div>
                    <div className="info-item">
                      <label>Consultation Fee:</label>
                      <span>${doctorProfile.consultation_fee}</span>
                    </div>
                    {doctorProfile.phone_number && (
                      <div className="info-item">
                        <label><i className="fas fa-phone"></i> Phone:</label>
                        <span>{doctorProfile.phone_number}</span>
                      </div>
                    )}
                    {doctorProfile.availability_schedule && (
                      <div className="info-item">
                        <label><i className="fas fa-clock"></i> Availability:</label>
                        <span>{doctorProfile.availability_schedule}</span>
                      </div>
                    )}
                    {doctorProfile.location && (
                      <div className="info-item">
                        <label><i className="fas fa-map-marker-alt"></i> Location:</label>
                        <span>{doctorProfile.location}</span>
                      </div>
                    )}
                    {doctorProfile.expertise_description && (
                      <div className="info-item">
                        <label>Expertise:</label>
                        <span>{doctorProfile.expertise_description}</span>
                      </div>
                    )}
                    <div className="info-item">
                      <label>Education:</label>
                      <span>{doctorProfile.education || 'Not specified'}</span>
                    </div>
                    <div className="info-item">
                      <label>Certifications:</label>
                      <span>{doctorProfile.certifications || 'Not specified'}</span>
                    </div>
                    <div className="info-item">
                      <label>Status:</label>
                      <span className={`status-badge ${doctorProfile.is_available ? 'status-available' : 'status-unavailable'}`}>
                        {doctorProfile.is_available ? 'Available' : 'Unavailable'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="profile-section">
              <div className="section-header">
                <h2>{editing ? 'Create Doctor Profile' : 'Create Doctor Profile'}</h2>
              </div>
              {editing ? (
                <form onSubmit={handleSubmit} className="profile-form">
                  {/* Profile Image Upload Section */}
                  <div className="image-upload-section">
                    <div className="image-preview-container">
                      {imagePreview ? (
                        <img 
                          src={imagePreview} 
                          alt="Profile Preview" 
                          className="profile-image-preview"
                        />
                      ) : (
                        <div className="image-placeholder">
                          <i className="fas fa-user-md"></i>
                          <span>No Image</span>
                        </div>
                      )}
                    </div>
                    <div className="image-upload-controls">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                      />
                      <button
                        type="button"
                        className="upload-image-btn"
                        onClick={triggerImageUpload}
                        disabled={uploadingImage}
                      >
                        {uploadingImage ? (
                          <><i className="fas fa-spinner fa-spin"></i> Uploading...</>
                        ) : (
                          <><i className="fas fa-camera"></i> {imagePreview ? 'Change Image' : 'Upload Image'}</>
                        )}
                      </button>
                      <p className="image-help-text">Upload a professional photo for your profile</p>
                    </div>
                  </div>

                  {/* Basic Information */}
                  <div className="form-section">
                    <h3>Basic Information</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="specialization">Specialization *</label>
                        <select
                          id="specialization"
                          name="specialization"
                          value={formData.specialization}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select specialization...</option>
                          {specializations.map(spec => (
                            <option key={spec} value={spec}>
                              {spec.charAt(0).toUpperCase() + spec.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label htmlFor="license_number">License Number *</label>
                        <input
                          type="text"
                          id="license_number"
                          name="license_number"
                          value={formData.license_number}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="years_of_experience">Years of Experience</label>
                        <input
                          type="number"
                          id="years_of_experience"
                          name="years_of_experience"
                          value={formData.years_of_experience}
                          onChange={handleInputChange}
                          min="0"
                          max="50"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="consultation_fee">Consultation Fee ($)</label>
                        <input
                          type="number"
                          id="consultation_fee"
                          name="consultation_fee"
                          value={formData.consultation_fee}
                          onChange={handleInputChange}
                          min="0"
                          step="0.01"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact & Availability */}
                  <div className="form-section">
                    <h3>Contact & Availability</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone_number">Phone Number</label>
                        <input
                          type="tel"
                          id="phone_number"
                          name="phone_number"
                          value={formData.phone_number}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="availability_schedule">Availability Schedule</label>
                        <input
                          type="text"
                          id="availability_schedule"
                          name="availability_schedule"
                          value={formData.availability_schedule}
                          onChange={handleInputChange}
                          placeholder="e.g., Mon-Fri, 9AM-5PM"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="location">Location/Office</label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g., Main Hospital, Floor 3"
                      />
                    </div>
                  </div>

                  {/* Professional Details */}
                  <div className="form-section">
                    <h3>Professional Details</h3>
                    <div className="form-group">
                      <label htmlFor="expertise_description">Expertise Description</label>
                      <textarea
                        id="expertise_description"
                        name="expertise_description"
                        value={formData.expertise_description}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g., Specialized in interventional cardiology and heart disease prevention"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="education">Education</label>
                      <textarea
                        id="education"
                        name="education"
                        value={formData.education}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g., MBBS, MD Cardiology, Harvard Medical School"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="certifications">Certifications</label>
                      <textarea
                        id="certifications"
                        name="certifications"
                        value={formData.certifications}
                        onChange={handleInputChange}
                        rows="3"
                        placeholder="e.g., Board Certified Cardiologist, Fellow of American College of Cardiology"
                      />
                    </div>
                  </div>

                  {/* Availability Status */}
                  <div className="form-section">
                    <h3>Availability Status</h3>
                    <div className="form-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="is_available"
                          checked={formData.is_available}
                          onChange={handleInputChange}
                        />
                        Available for appointments
                      </label>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="is_available"
                        checked={formData.is_available}
                        onChange={handleInputChange}
                      />
                      Available for appointments
                    </label>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="save-btn" disabled={loading}>
                      {loading ? 'Saving...' : 'Create Profile'}
                    </button>
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="no-profile">
                  <p>You need to create your doctor profile to start receiving appointments.</p>
                  <button className="create-profile-btn" onClick={() => setEditing(true)}>
                    Create Profile
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Quick Stats */}
          {doctorProfile && (
            <div className="profile-section">
              <div className="section-header">
                <h2>Profile Statistics</h2>
              </div>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">Active</div>
                  <div className="stat-label">Profile Status</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{doctorProfile.years_of_experience || 0}</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">${doctorProfile.consultation_fee || 0}</div>
                  <div className="stat-label">Consultation Fee</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
