import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import FuturisticLoader from '../components/FuturisticLoader';
import './AdminDoctorRegistration.css';

const AdminDoctorRegistration = () => {
  const { authToken } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    specialty: '',
    license_number: '',
    experience: '',
    education: '',
    certifications: '',
    consultation_fee: '',
    phone_number: '',
    location: '',
    description: ''
  });

  const specializations = [
    'cardiology', 'dermatology', 'endocrinology', 'gastroenterology',
    'neurology', 'oncology', 'orthopedics', 'pediatrics', 'psychiatry',
    'radiology', 'surgery', 'emergency', 'general'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/admin/register-doctor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Doctor registered successfully!');
        setMessageType('success');
        setFormData({
          email: '',
          password: '',
          name: '',
          specialty: '',
          license_number: '',
          experience: '',
          education: '',
          certifications: '',
          consultation_fee: '',
          phone_number: '',
          location: '',
          description: ''
        });
        
        // Redirect to admin dashboard after 2 seconds
        setTimeout(() => {
          navigate('/admin/dashboard');
        }, 2000);
      } else {
        // Handle validation errors properly
        if (data.detail && Array.isArray(data.detail)) {
          const errorMessages = data.detail.map(error => `${error.loc.join('.')}: ${error.msg}`).join(', ');
          setMessage(errorMessages);
        } else {
          setMessage(data.detail || 'Failed to register doctor');
        }
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error registering doctor:', error);
      setMessage('An error occurred while registering the doctor');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <FuturisticLoader />;
  }

  return (
    <div className="admin-doctor-registration">
      <div className="container">
        <div className="registration-card">
          <div className="card-header">
            <h2><i className="fas fa-user-md"></i> Register New Doctor</h2>
            <p>Add a new doctor to the E-Hospital system</p>
          </div>

          {message && (
            <div className={`alert alert-${messageType === 'success' ? 'success' : 'danger'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="registration-form">
            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Specialization *</label>
                  <select
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    required
                    className="form-control"
                  >
                    <option value="">Select Specialization</option>
                    {specializations.map(spec => (
                      <option key={spec} value={spec}>
                        {spec.charAt(0).toUpperCase() + spec.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>License Number *</label>
                  <input
                    type="text"
                    name="license_number"
                    value={formData.license_number}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Years of Experience</label>
                  <input
                    type="number"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group">
                  <label>Consultation Fee</label>
                  <input
                    type="number"
                    name="consultation_fee"
                    value={formData.consultation_fee}
                    onChange={handleChange}
                    className="form-control"
                    step="0.01"
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="form-control"
                placeholder="City, State"
              />
            </div>

            <div className="form-group">
              <label>Education</label>
              <textarea
                name="education"
                value={formData.education}
                onChange={handleChange}
                className="form-control"
                rows="3"
                placeholder="Medical degree, university, year of graduation"
              />
            </div>

            <div className="form-group">
              <label>Certifications</label>
              <textarea
                name="certifications"
                value={formData.certifications}
                onChange={handleChange}
                className="form-control"
                rows="3"
                placeholder="Professional certifications and licenses"
              />
            </div>

            <div className="form-group">
              <label>Expertise Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                rows="4"
                placeholder="Brief description of expertise, specializations, and areas of focus"
              />
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => navigate('/admin/dashboard')} className="btn btn-secondary">
                <i className="fas fa-arrow-left"></i> Back to Dashboard
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Registering...
                  </>
                ) : (
                  <>
                    <i className="fas fa-user-plus"></i> Register Doctor
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDoctorRegistration;
