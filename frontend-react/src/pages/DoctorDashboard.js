import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import FuturisticLoader from '../components/FuturisticLoader';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
  const { currentUser, authToken } = useAuth();
  const [stats, setStats] = useState({
    totalAppointments: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDoctorData = useCallback(async () => {
    try {
      // Load doctor's appointments
      const appointmentsResponse = await fetch('/api/appointments/my-appointments', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (appointmentsResponse.ok) {
        const data = await appointmentsResponse.json();
        const appointments = data.appointments || [];
        
        const today = new Date().toDateString();
        const todayAppts = appointments.filter(apt => 
          new Date(apt.appointment_date).toDateString() === today
        );
        
        const pendingAppts = appointments.filter(apt => 
          apt.status === 'scheduled' || apt.status === 'confirmed'
        );
        
        const completedAppts = appointments.filter(apt => 
          apt.status === 'completed'
        );

        setStats({
          totalAppointments: appointments.length,
          todayAppointments: todayAppts.length,
          pendingAppointments: pendingAppts.length,
          completedAppointments: completedAppts.length
        });

        // Get recent appointments (last 5)
        setRecentAppointments(appointments.slice(0, 5));
      }
    } catch (error) {
      console.error('Error loading doctor data:', error);
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    if (currentUser) {
      loadDoctorData();
    }
  }, [currentUser, loadDoctorData]);

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
    try {
      const response = await fetch(`/api/appointments/${appointmentId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          status: newStatus,
          notes: `Status updated to ${newStatus}`
        })
      });

      if (response.ok) {
        // Reload data
        loadDoctorData();
      }
    } catch (error) {
      console.error('Error updating appointment status:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'status-scheduled';
      case 'confirmed': return 'status-confirmed';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-scheduled';
    }
  };

  if (loading) {
    return (
      <div className="doctor-dashboard-page">
        <div className="container">
          <div className="text-center py-5">
            <FuturisticLoader size="large" text="Loading Dashboard..." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-dashboard-page">
      <div className="container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h1>Welcome, Dr. {currentUser?.full_name || currentUser?.email}!</h1>
          <p>Manage your appointments and patient care</p>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="stat-content">
                <h3>Total Appointments</h3>
                <p className="stat-value">{stats.totalAppointments}</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-content">
                <h3>Today's Appointments</h3>
                <p className="stat-value">{stats.todayAppointments}</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-hourglass-half"></i>
              </div>
              <div className="stat-content">
                <h3>Pending</h3>
                <p className="stat-value">{stats.pendingAppointments}</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-content">
                <h3>Completed</h3>
                <p className="stat-value">{stats.completedAppointments}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="quick-actions-card">
              <h3>Quick Actions</h3>
              <div className="row">
                <div className="col-lg-3 col-md-6 mb-3">
                  <Link to="/doctor/appointments" className="quick-action-btn">
                    <div className="action-icon">
                      <i className="fas fa-calendar-check"></i>
                    </div>
                    <h5>Manage Appointments</h5>
                    <p>View and update appointments</p>
                  </Link>
                </div>

                <div className="col-lg-3 col-md-6 mb-3">
                  <Link to="/doctor/profile" className="quick-action-btn">
                    <div className="action-icon">
                      <i className="fas fa-user-md"></i>
                    </div>
                    <h5>Doctor Profile</h5>
                    <p>Update your information</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="row">
          <div className="col-12">
            <div className="recent-appointments-card">
              <div className="card-header">
                <h3>Recent Appointments</h3>
                <Link to="/doctor/appointments" className="btn btn-outline-primary btn-sm">
                  View All
                </Link>
              </div>
              
              {recentAppointments.length === 0 ? (
                <div className="no-appointments">
                  <p>No appointments found.</p>
                </div>
              ) : (
                <div className="appointments-list">
                  {recentAppointments.map(appointment => (
                    <div key={appointment.id} className="appointment-item">
                      <div className="appointment-info">
                        <div className="patient-name">
                          <h6>{appointment.patient_name}</h6>
                          <span className={`status-badge ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </div>
                        <div className="appointment-details">
                          <p><i className="fas fa-calendar"></i> {formatDate(appointment.appointment_date)}</p>
                          {appointment.symptoms && (
                            <p><i className="fas fa-notes-medical"></i> {appointment.symptoms}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="appointment-actions">
                        {appointment.status === 'scheduled' && (
                          <>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                            >
                              Confirm
                            </button>
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                            >
                              Complete
                            </button>
                          </>
                        )}
                        {appointment.status === 'confirmed' && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
