import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import FuturisticLoader from '../components/FuturisticLoader';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    profileStatus: 'Loading...',
    upcomingAppointments: 0,
    totalDiagnoses: 0
  });
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      // Load profile status
      try {
        if (currentUser?.role === 'doctor') {
          await axios.get('/doctors/me');
        } else {
          await axios.get('/patients/me');
        }
        setStats(prev => ({ ...prev, profileStatus: 'Complete' }));
      } catch (error) {
        if (error.response?.status === 404) {
          setStats(prev => ({ ...prev, profileStatus: 'Incomplete' }));
        }
      }

      // Load appointments count
      try {
        const appointmentsResponse = await axios.get('/appointments/my-appointments');
        const upcomingCount = appointmentsResponse.data.appointments.filter(apt => 
          new Date(apt.appointment_date) > new Date() && apt.status !== 'cancelled'
        ).length;
        setStats(prev => ({ ...prev, upcomingAppointments: upcomingCount }));
      } catch (error) {
        console.error('Error loading appointments:', error);
      }

      // Load diagnosis count (commented out - endpoint doesn't exist)
      // try {
      //   const diagnosisResponse = await axios.get('/ai/diagnosis-history');
      //   setStats(prev => ({ ...prev, totalDiagnoses: diagnosisResponse.data.diagnoses.length }));
      // } catch (error) {
      //   console.error('Error loading diagnoses:', error);
      // }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Redirect based on user role
  if (currentUser?.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  
  if (currentUser?.role === 'doctor') {
    return <Navigate to="/doctor/dashboard" replace />;
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="text-center py-5">
            <FuturisticLoader size="large" text="Loading Dashboard..." />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h1>Welcome back, {currentUser?.full_name || currentUser?.email}!</h1>
          <p>Here's an overview of your health journey</p>
        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-lg-4 col-md-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <div className="stat-content">
                <h3>Profile Status</h3>
                <p className={`stat-value ${stats.profileStatus === 'Complete' ? 'text-success' : 'text-warning'}`}>
                  {stats.profileStatus}
                </p>
                {stats.profileStatus === 'Incomplete' && (
                  <Link to="/profile" className="btn btn-sm btn-outline-primary">
                    Complete Profile
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-3">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-content">
                <h3>Upcoming Appointments</h3>
                <p className="stat-value">{stats.upcomingAppointments}</p>
                <Link to="/my-appointments" className="btn btn-sm btn-outline-primary">
                  View All
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-3">

          </div>
        </div>

        {/* Quick Actions */}
        <div className="row">
          <div className="col-12">
            <div className="quick-actions-card">
              <h3>Quick Actions</h3>
              <div className="row">


                <div className="col-lg-3 col-md-6 mb-3">
                  <Link to="/appointments" className="quick-action-btn">
                    <div className="action-icon">
                      <i className="fas fa-calendar-plus"></i>
                    </div>
                    <h5>Book Appointment</h5>
                    <p>Schedule with specialists</p>
                  </Link>
                </div>

                <div className="col-lg-3 col-md-6 mb-3">
                  <Link to="/profile" className="quick-action-btn">
                    <div className="action-icon">
                      <i className="fas fa-user-edit"></i>
                    </div>
                    <h5>Update Profile</h5>
                    <p>Manage your information</p>
                  </Link>
                </div>

                <div className="col-lg-3 col-md-6 mb-3">
                  <Link to="/doctors" className="quick-action-btn">
                    <div className="action-icon">
                      <i className="fas fa-user-md"></i>
                    </div>
                    <h5>Find Doctors</h5>
                    <p>Browse specialists</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="row">
          <div className="col-12">
            <div className="recent-activity-card">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon">
                    <i className="fas fa-sign-in-alt"></i>
                  </div>
                  <div className="activity-content">
                    <h6>Logged in to E-Hospital</h6>
                    <p>Welcome back! Your session is active.</p>
                    <small className="text-muted">Just now</small>
                  </div>
                </div>
                
                {stats.profileStatus === 'Complete' && (
                  <div className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-user-check"></i>
                    </div>
                    <div className="activity-content">
                      <h6>Profile Complete</h6>
                      <p>Your patient profile is up to date.</p>
                      <small className="text-muted">Profile updated</small>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
