import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import FuturisticLoader from '../components/FuturisticLoader';
import './DoctorAppointments.css';

const DoctorAppointments = () => {
  const { currentUser, authToken } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [filter, setFilter] = useState('all'); // all, scheduled, confirmed, completed, cancelled

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/appointments/my-appointments', {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAppointments(data.appointments || []);
      } else {
        setMessage('Failed to load appointments');
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
      setMessage('Error loading appointments');
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    if (currentUser) {
      loadAppointments();
    }
  }, [currentUser, loadAppointments]);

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
          notes: `Status updated to ${newStatus} by Dr. ${currentUser?.full_name || currentUser?.email}`
        })
      });

      if (response.ok) {
        setMessage(`Appointment status updated to ${newStatus}`);
        loadAppointments(); // Reload appointments
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to update appointment status');
      }
    } catch (error) {
      console.error('Error updating appointment status:', error);
      setMessage('Error updating appointment status');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'scheduled': return '🕐 Scheduled';
      case 'confirmed': return '✅ Confirmed';
      case 'completed': return '🏥 Completed';
      case 'cancelled': return '❌ Cancelled';
      default: return '🕐 Scheduled';
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    if (filter === 'all') return true;
    return appointment.status === filter;
  });

  const getStats = () => {
    const total = appointments.length;
    const scheduled = appointments.filter(apt => apt.status === 'scheduled').length;
    const confirmed = appointments.filter(apt => apt.status === 'confirmed').length;
    const completed = appointments.filter(apt => apt.status === 'completed').length;
    const cancelled = appointments.filter(apt => apt.status === 'cancelled').length;

    return { total, scheduled, confirmed, completed, cancelled };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="doctor-appointments-page">
        <div className="container">
          <div className="text-center py-5">
            <FuturisticLoader size="large" text="Loading Appointments..." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-appointments-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Manage Appointments</h1>
          <p>View and manage all your patient appointments</p>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-lg-2 col-md-4 col-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="stat-content">
                <h4>Total</h4>
                <p className="stat-value">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-content">
                <h4>Scheduled</h4>
                <p className="stat-value">{stats.scheduled}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-content">
                <h4>Confirmed</h4>
                <p className="stat-value">{stats.confirmed}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-hospital"></i>
              </div>
              <div className="stat-content">
                <h4>Completed</h4>
                <p className="stat-value">{stats.completed}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-times-circle"></i>
              </div>
              <div className="stat-content">
                <h4>Cancelled</h4>
                <p className="stat-value">{stats.cancelled}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="filter-section mb-4">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Appointments
            </button>
            <button
              className={`filter-btn ${filter === 'scheduled' ? 'active' : ''}`}
              onClick={() => setFilter('scheduled')}
            >
              Scheduled
            </button>
            <button
              className={`filter-btn ${filter === 'confirmed' ? 'active' : ''}`}
              onClick={() => setFilter('confirmed')}
            >
              Confirmed
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
            <button
              className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
              onClick={() => setFilter('cancelled')}
            >
              Cancelled
            </button>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="alert alert-info alert-dismissible fade show" role="alert">
            {message}
            <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
          </div>
        )}

        {/* Appointments List */}
        <div className="appointments-container">
          {filteredAppointments.length === 0 ? (
            <div className="no-appointments">
              <div className="no-appointments-icon">
                <i className="fas fa-calendar-times"></i>
              </div>
              <h3>No appointments found</h3>
              <p>No appointments match the current filter.</p>
            </div>
          ) : (
            <div className="appointments-list">
              {filteredAppointments.map(appointment => (
                <div key={appointment.id} className="appointment-card">
                  <div className="appointment-header">
                    <div className="patient-info">
                      <h5>{appointment.patient_name}</h5>
                      <span className={`status-badge ${getStatusColor(appointment.status)}`}>
                        {getStatusBadge(appointment.status)}
                      </span>
                    </div>
                    <div className="appointment-date">
                      <i className="fas fa-calendar"></i>
                      {formatDate(appointment.appointment_date)}
                    </div>
                  </div>

                  <div className="appointment-details">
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
                    {appointment.patient_phone && (
                      <div className="detail-item">
                        <i className="fas fa-phone"></i>
                        <span><strong>Patient Phone:</strong> {appointment.patient_phone}</span>
                      </div>
                    )}
                  </div>

                  <div className="appointment-actions">
                    {appointment.status === 'scheduled' && (
                      <>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                        >
                          <i className="fas fa-check"></i> Confirm
                        </button>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                        >
                          <i className="fas fa-hospital"></i> Complete
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                        >
                          <i className="fas fa-times"></i> Cancel
                        </button>
                      </>
                    )}
                    {appointment.status === 'confirmed' && (
                      <>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                        >
                          <i className="fas fa-hospital"></i> Complete
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                        >
                          <i className="fas fa-times"></i> Cancel
                        </button>
                      </>
                    )}
                    {(appointment.status === 'completed' || appointment.status === 'cancelled') && (
                      <span className="text-muted">No actions available</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointments;
