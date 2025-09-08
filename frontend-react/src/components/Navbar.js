import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { currentUser, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        {/* Brand/Logo */}
        <Link className="navbar-brand" to="/">
          <i className="fas fa-hospital-alt me-2"></i>
          E-Hospital
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Main Navigation Links */}
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="fas fa-home me-1"></i>Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/doctors">
                <i className="fas fa-user-md me-1"></i>Doctors
              </Link>
            </li>
          </ul>

          {/* Authenticated User Navigation */}
          {isAuthenticated && (
            <ul className="navbar-nav me-auto">
              {currentUser?.role === 'admin' ? (
                // Admin Navigation
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/admin/dashboard">
                      <i className="fas fa-tachometer-alt me-1"></i>Admin Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/admin/register-doctor">
                      <i className="fas fa-user-md me-1"></i>Register Doctor
                    </Link>
                  </li>
                </>
              ) : currentUser?.role === 'doctor' ? (
                // Doctor Navigation
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/doctor/dashboard">
                      <i className="fas fa-tachometer-alt me-1"></i>Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/doctor/profile">
                      <i className="fas fa-user-md me-1"></i>Doctor Profile
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/doctor/appointments">
                      <i className="fas fa-calendar-check me-1"></i>Manage Appointments
                    </Link>
                  </li>
                </>
              ) : (
                // Patient Navigation
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/appointments">
                      <i className="fas fa-calendar-plus me-1"></i>Book Appointment
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/dashboard">
                      <i className="fas fa-tachometer-alt me-1"></i>Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/my-appointments">
                      <i className="fas fa-calendar-check me-1"></i>My Appointments
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/profile">
                      <i className="fas fa-user me-1"></i>Profile
                    </Link>
                  </li>
                </>
              )}
            </ul>
          )}

          {/* User Actions */}
          <ul className="navbar-nav ms-auto">
            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link btn btn-outline-light me-2" to="/login">
                    <i className="fas fa-sign-in-alt me-1"></i>Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link btn btn-primary" to="/register">
                    <i className="fas fa-user-plus me-1"></i>Register
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button 
                  className="nav-link btn btn-danger logout-btn" 
                  onClick={handleLogout}
                  style={{ minWidth: '100px' }}
                >
                  <i className="fas fa-sign-out-alt me-1"></i>Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
