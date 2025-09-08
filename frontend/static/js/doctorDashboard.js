// Doctor Dashboard functionality

class DoctorDashboard {
    constructor() {
        this.dashboardData = null;
        this.isLoading = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Add event listeners for dashboard actions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('view-appointment-details-btn')) {
                const appointmentId = e.target.dataset.appointmentId;
                this.viewAppointmentDetails(appointmentId);
            }
            
            if (e.target.classList.contains('update-appointment-status-btn')) {
                const appointmentId = e.target.dataset.appointmentId;
                const status = e.target.dataset.status;
                this.updateAppointmentStatus(appointmentId, status);
            }
        });
    }
    
    async loadDoctorDashboardData() {
        const content = document.getElementById('doctorDashboardContent');
        if (!content) return;
        
        this.isLoading = true;
        showFullPageLoader('Loading your dashboard...');
        
        try {
            // Fetch doctor's appointments
            const appointmentsResponse = await fetch('/api/appointments/doctor-appointments', {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            let appointments = [];
            if (appointmentsResponse.ok) {
                appointments = await appointmentsResponse.json();
            }
            
            // Fetch doctor's profile
            const profileResponse = await fetch('/api/doctors/me', {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            let profile = null;
            if (profileResponse.ok) {
                profile = await profileResponse.json();
            }
            
            this.dashboardData = {
                appointments,
                profile,
                stats: this.calculateStats(appointments)
            };
            
            this.renderDoctorDashboard();
        } catch (error) {
            console.error('Error loading doctor dashboard:', error);
            this.renderDoctorDashboard();
        } finally {
            this.isLoading = false;
            hideFullPageLoader();
        }
    }
    
    calculateStats(appointments) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        const todayAppointments = appointments.filter(apt => 
            apt.appointment_date.startsWith(todayStr) && apt.status === 'confirmed'
        );
        
        const upcomingAppointments = appointments.filter(apt => 
            new Date(apt.appointment_date) > today && apt.status === 'confirmed'
        );
        
        const completedAppointments = appointments.filter(apt => 
            new Date(apt.appointment_date) <= today && apt.status === 'completed'
        );
        
        const pendingAppointments = appointments.filter(apt => 
            apt.status === 'pending'
        );
        
        return {
            today: todayAppointments.length,
            upcoming: upcomingAppointments.length,
            completed: completedAppointments.length,
            pending: pendingAppointments.length,
            total: appointments.length
        };
    }
    
    renderDoctorDashboard() {
        const content = document.getElementById('doctorDashboardContent');
        if (!content) return;
        
        const { appointments, profile, stats } = this.dashboardData || { appointments: [], profile: null, stats: { today: 0, upcoming: 0, completed: 0, pending: 0, total: 0 } };
        
        content.innerHTML = `
            <div class="col-12">
                <!-- Welcome Section -->
                <div class="welcome-section mb-4">
                    <div class="row align-items-center">
                        <div class="col-md-8">
                            <h2>Welcome back, Dr. ${profile?.name || 'Doctor'}!</h2>
                            <p class="text-muted">Manage your appointments and patient care from your dashboard.</p>
                        </div>
                        <div class="col-md-4 text-end">
                            <div class="quick-actions">
                                <button class="btn btn-primary me-2" onclick="showDoctorAppointments()">
                                    <i class="fas fa-calendar-check me-1"></i>View All Appointments
                                </button>
                                <button class="btn btn-outline-primary" onclick="showDoctorProfile()">
                                    <i class="fas fa-user-md me-1"></i>Update Profile
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Stats Cards -->
                <div class="row mb-4">
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card today">
                            <div class="stats-icon">
                                <i class="fas fa-calendar-day"></i>
                            </div>
                            <div class="stats-content">
                                <h3>${stats.today}</h3>
                                <p>Today's Appointments</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card upcoming">
                            <div class="stats-icon">
                                <i class="fas fa-calendar-week"></i>
                            </div>
                            <div class="stats-content">
                                <h3>${stats.upcoming}</h3>
                                <p>Upcoming</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card completed">
                            <div class="stats-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <div class="stats-content">
                                <h3>${stats.completed}</h3>
                                <p>Completed</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card pending">
                            <div class="stats-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="stats-content">
                                <h3>${stats.pending}</h3>
                                <p>Pending</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card total">
                            <div class="stats-icon">
                                <i class="fas fa-calendar-alt"></i>
                            </div>
                            <div class="stats-content">
                                <h3>${stats.total}</h3>
                                <p>Total</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card patients">
                            <div class="stats-icon">
                                <i class="fas fa-users"></i>
                            </div>
                            <div class="stats-content">
                                <h3>${this.getUniquePatients(appointments)}</h3>
                                <p>Patients</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Today's Appointments -->
                <div class="row mb-4">
                    <div class="col-12">
                        <div class="dashboard-section">
                            <div class="section-header">
                                <h3>
                                    <i class="fas fa-calendar-day me-2"></i>
                                    Today's Appointments
                                </h3>
                                <a href="#" onclick="showDoctorAppointments()" class="btn btn-sm btn-outline-primary">
                                    View All
                                </a>
                            </div>
                            <div class="section-content">
                                ${this.renderTodayAppointments(appointments)}
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Recent Activity -->
                <div class="row">
                    <div class="col-md-8">
                        <div class="dashboard-section">
                            <div class="section-header">
                                <h3>
                                    <i class="fas fa-history me-2"></i>
                                    Recent Appointments
                                </h3>
                            </div>
                            <div class="section-content">
                                ${this.renderRecentAppointments(appointments)}
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="dashboard-section">
                            <div class="section-header">
                                <h3>
                                    <i class="fas fa-chart-pie me-2"></i>
                                    Quick Stats
                                </h3>
                            </div>
                            <div class="section-content">
                                ${this.renderQuickStats(stats)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderTodayAppointments(appointments) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        const todayAppointments = appointments.filter(apt => 
            apt.appointment_date.startsWith(todayStr) && apt.status === 'confirmed'
        ).sort((a, b) => new Date(a.appointment_date) - new Date(b.appointment_date));
        
        if (todayAppointments.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-calendar-times"></i>
                    </div>
                    <h4>No appointments today</h4>
                    <p>You have a free day! Check your upcoming appointments.</p>
                </div>
            `;
        }
        
        return `
            <div class="appointments-list">
                ${todayAppointments.map(appointment => this.renderAppointmentItem(appointment)).join('')}
            </div>
        `;
    }
    
    renderRecentAppointments(appointments) {
        const recentAppointments = appointments
            .sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date))
            .slice(0, 5);
        
        if (recentAppointments.length === 0) {
            return `
                <div class="empty-state">
                    <p>No recent appointments</p>
                </div>
            `;
        }
        
        return `
            <div class="recent-appointments">
                ${recentAppointments.map(appointment => this.renderRecentAppointmentItem(appointment)).join('')}
            </div>
        `;
    }
    
    renderAppointmentItem(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        const timeStr = appointmentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        return `
            <div class="appointment-item">
                <div class="appointment-time">
                    <i class="fas fa-clock"></i>
                    <span>${timeStr}</span>
                </div>
                <div class="appointment-info">
                    <h5>${appointment.patient_name}</h5>
                    <p class="text-muted">${appointment.notes || 'No notes'}</p>
                </div>
                <div class="appointment-actions">
                    <button class="btn btn-sm btn-outline-primary view-appointment-details-btn" data-appointment-id="${appointment.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-success update-appointment-status-btn" data-appointment-id="${appointment.id}" data-status="completed">
                        <i class="fas fa-check"></i>
                    </button>
                </div>
            </div>
        `;
    }
    
    renderRecentAppointmentItem(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        const dateStr = appointmentDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const timeStr = appointmentDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        return `
            <div class="recent-appointment-item">
                <div class="appointment-date">
                    <span class="date">${dateStr}</span>
                    <span class="time">${timeStr}</span>
                </div>
                <div class="appointment-details">
                    <h6>${appointment.patient_name}</h6>
                    <span class="status-badge ${appointment.status}">${appointment.status}</span>
                </div>
            </div>
        `;
    }
    
    renderQuickStats(stats) {
        const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
        const todayRate = stats.total > 0 ? Math.round((stats.today / stats.total) * 100) : 0;
        
        return `
            <div class="quick-stats">
                <div class="stat-item">
                    <div class="stat-label">Completion Rate</div>
                    <div class="stat-value">${completionRate}%</div>
                    <div class="stat-bar">
                        <div class="stat-bar-fill" style="width: ${completionRate}%"></div>
                    </div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Today's Load</div>
                    <div class="stat-value">${todayRate}%</div>
                    <div class="stat-bar">
                        <div class="stat-bar-fill" style="width: ${todayRate}%"></div>
                    </div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Pending Actions</div>
                    <div class="stat-value">${stats.pending}</div>
                </div>
            </div>
        `;
    }
    
    getUniquePatients(appointments) {
        const patientIds = new Set(appointments.map(apt => apt.patient_id));
        return patientIds.size;
    }
    
    async viewAppointmentDetails(appointmentId) {
        try {
            const response = await fetch(`/api/appointments/${appointmentId}`, {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                const appointment = await response.json();
                this.showAppointmentDetailsModal(appointment);
            } else {
                showError('Failed to load appointment details');
            }
        } catch (error) {
            console.error('Error loading appointment details:', error);
            showError('Network error. Please try again.');
        }
    }
    
    showAppointmentDetailsModal(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.id = 'appointmentDetailsModal';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Appointment Details</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-6">
                                <h6>Patient Information</h6>
                                <div class="detail-group">
                                    <label>Name:</label>
                                    <span>${appointment.patient_name}</span>
                                </div>
                                <div class="detail-group">
                                    <label>Email:</label>
                                    <span>${appointment.patient_email || 'N/A'}</span>
                                </div>
                                <div class="detail-group">
                                    <label>Phone:</label>
                                    <span>${appointment.patient_phone || 'N/A'}</span>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <h6>Appointment Information</h6>
                                <div class="detail-group">
                                    <label>Date:</label>
                                    <span>${appointmentDate.toLocaleDateString()}</span>
                                </div>
                                <div class="detail-group">
                                    <label>Time:</label>
                                    <span>${appointmentDate.toLocaleTimeString()}</span>
                                </div>
                                <div class="detail-group">
                                    <label>Status:</label>
                                    <span class="status-badge ${appointment.status}">${appointment.status}</span>
                                </div>
                            </div>
                        </div>
                        <div class="row mt-3">
                            <div class="col-12">
                                <h6>Notes</h6>
                                <p>${appointment.notes || 'No notes provided'}</p>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        ${appointment.status === 'confirmed' ? `
                            <button type="button" class="btn btn-success" onclick="doctorDashboard.updateAppointmentStatus('${appointment.id}', 'completed')">
                                Mark as Completed
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
        
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
    
    async updateAppointmentStatus(appointmentId, status) {
        try {
            const response = await fetch(`/api/appointments/${appointmentId}/status`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status })
            });
            
            if (response.ok) {
                showSuccess(`Appointment marked as ${status}`);
                this.loadDoctorDashboardData(); // Reload dashboard
                
                // Close modal if open
                const modal = document.getElementById('appointmentDetailsModal');
                if (modal) {
                    bootstrap.Modal.getInstance(modal).hide();
                }
            } else {
                const data = await response.json();
                showError('Failed to update appointment: ' + (data.detail || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error updating appointment status:', error);
            showError('Network error. Please try again.');
        }
    }
}

// Initialize doctor dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.doctorDashboard = new DoctorDashboard();
});

// Export to global scope
window.DoctorDashboard = DoctorDashboard;

// Global function for loading doctor dashboard
async function loadDoctorDashboardData() {
    if (window.doctorDashboard) {
        await window.doctorDashboard.loadDoctorDashboardData();
    }
}
