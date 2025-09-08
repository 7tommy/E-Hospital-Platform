// My Appointments functionality

class MyAppointments {
    constructor() {
        this.appointments = [];
        this.isLoading = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Add event listeners for appointment actions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('cancel-appointment-btn')) {
                const appointmentId = e.target.dataset.appointmentId;
                this.cancelAppointment(appointmentId);
            }
            
            if (e.target.classList.contains('reschedule-appointment-btn')) {
                const appointmentId = e.target.dataset.appointmentId;
                this.showRescheduleModal(appointmentId);
            }
            
            if (e.target.classList.contains('view-appointment-btn')) {
                const appointmentId = e.target.dataset.appointmentId;
                this.viewAppointmentDetails(appointmentId);
            }
        });
    }
    
    async loadMyAppointments() {
        const content = document.getElementById('myAppointmentsContent');
        if (!content) return;
        
        this.isLoading = true;
        showFullPageLoader('Loading your appointments...');
        
        try {
            const response = await fetch('/api/appointments/my-appointments', {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                this.appointments = await response.json();
                this.renderMyAppointments();
            } else {
                console.error('Failed to load appointments');
                this.renderMyAppointments([]);
            }
        } catch (error) {
            console.error('Error loading appointments:', error);
            this.renderMyAppointments([]);
        } finally {
            this.isLoading = false;
            hideFullPageLoader();
        }
    }
    
    renderMyAppointments(appointments = this.appointments) {
        const content = document.getElementById('myAppointmentsContent');
        if (!content) return;
        
        if (!appointments || appointments.length === 0) {
            content.innerHTML = `
                <div class="col-12">
                    <div class="empty-state">
                        <div class="empty-state-icon">
                            <i class="fas fa-calendar-times"></i>
                        </div>
                        <h3>No Appointments Found</h3>
                        <p>You haven't booked any appointments yet.</p>
                        <a href="#" onclick="showAppointments()" class="btn btn-primary">
                            <i class="fas fa-calendar-plus me-2"></i>Book Your First Appointment
                        </a>
                    </div>
                </div>
            `;
            return;
        }
        
        // Group appointments by status
        const upcoming = appointments.filter(apt => apt.status === 'confirmed' && new Date(apt.appointment_date) > new Date());
        const past = appointments.filter(apt => new Date(apt.appointment_date) <= new Date());
        const cancelled = appointments.filter(apt => apt.status === 'cancelled');
        
        content.innerHTML = `
            <div class="col-12">
                <!-- Appointments Summary -->
                <div class="row mb-4">
                    <div class="col-md-3">
                        <div class="summary-card">
                            <div class="summary-icon upcoming">
                                <i class="fas fa-calendar-check"></i>
                            </div>
                            <div class="summary-content">
                                <h4>${upcoming.length}</h4>
                                <p>Upcoming</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="summary-card">
                            <div class="summary-icon completed">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <div class="summary-content">
                                <h4>${past.length}</h4>
                                <p>Completed</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="summary-card">
                            <div class="summary-icon cancelled">
                                <i class="fas fa-times-circle"></i>
                            </div>
                            <div class="summary-content">
                                <h4>${cancelled.length}</h4>
                                <p>Cancelled</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="summary-card">
                            <div class="summary-icon total">
                                <i class="fas fa-calendar-alt"></i>
                            </div>
                            <div class="summary-content">
                                <h4>${appointments.length}</h4>
                                <p>Total</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Upcoming Appointments -->
                ${upcoming.length > 0 ? `
                    <div class="appointments-section mb-4">
                        <h3 class="section-title">
                            <i class="fas fa-calendar-check me-2"></i>
                            Upcoming Appointments
                        </h3>
                        <div class="row">
                            ${upcoming.map(appointment => this.renderAppointmentCard(appointment)).join('')}
                        </div>
                    </div>
                ` : ''}
                
                <!-- Past Appointments -->
                ${past.length > 0 ? `
                    <div class="appointments-section mb-4">
                        <h3 class="section-title">
                            <i class="fas fa-history me-2"></i>
                            Past Appointments
                        </h3>
                        <div class="row">
                            ${past.map(appointment => this.renderAppointmentCard(appointment)).join('')}
                        </div>
                    </div>
                ` : ''}
                
                <!-- Cancelled Appointments -->
                ${cancelled.length > 0 ? `
                    <div class="appointments-section">
                        <h3 class="section-title">
                            <i class="fas fa-times-circle me-2"></i>
                            Cancelled Appointments
                        </h3>
                        <div class="row">
                            ${cancelled.map(appointment => this.renderAppointmentCard(appointment)).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    renderAppointmentCard(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        const isUpcoming = appointment.status === 'confirmed' && appointmentDate > new Date();
        const isPast = appointmentDate <= new Date();
        const isCancelled = appointment.status === 'cancelled';
        
        let statusClass = '';
        let statusIcon = '';
        let statusText = '';
        
        if (isCancelled) {
            statusClass = 'cancelled';
            statusIcon = 'fas fa-times-circle';
            statusText = 'Cancelled';
        } else if (isPast) {
            statusClass = 'completed';
            statusIcon = 'fas fa-check-circle';
            statusText = 'Completed';
        } else {
            statusClass = 'upcoming';
            statusIcon = 'fas fa-calendar-check';
            statusText = 'Upcoming';
        }
        
        return `
            <div class="col-lg-6 col-md-12 mb-3">
                <div class="appointment-card ${statusClass}">
                    <div class="appointment-header">
                        <div class="appointment-status">
                            <i class="${statusIcon}"></i>
                            <span>${statusText}</span>
                        </div>
                        <div class="appointment-date">
                            <i class="fas fa-calendar me-1"></i>
                            ${this.formatDate(appointmentDate)}
                        </div>
                    </div>
                    
                    <div class="appointment-body">
                        <div class="doctor-info">
                            <div class="doctor-avatar">
                                <i class="fas fa-user-md"></i>
                            </div>
                            <div class="doctor-details">
                                <h5>Dr. ${appointment.doctor_name}</h5>
                                <p class="specialty">${appointment.doctor_specialty}</p>
                            </div>
                        </div>
                        
                        <div class="appointment-details">
                            <div class="detail-item">
                                <i class="fas fa-clock me-2"></i>
                                <span>${this.formatTime(appointmentDate)}</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-map-marker-alt me-2"></i>
                                <span>${appointment.location || 'Hospital'}</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-sticky-note me-2"></i>
                                <span>${appointment.notes || 'No notes'}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="appointment-actions">
                        ${isUpcoming ? `
                            <button class="btn btn-outline-primary btn-sm view-appointment-btn" data-appointment-id="${appointment.id}">
                                <i class="fas fa-eye me-1"></i>View Details
                            </button>
                            <button class="btn btn-outline-warning btn-sm reschedule-appointment-btn" data-appointment-id="${appointment.id}">
                                <i class="fas fa-calendar-edit me-1"></i>Reschedule
                            </button>
                            <button class="btn btn-outline-danger btn-sm cancel-appointment-btn" data-appointment-id="${appointment.id}">
                                <i class="fas fa-times me-1"></i>Cancel
                            </button>
                        ` : `
                            <button class="btn btn-outline-primary btn-sm view-appointment-btn" data-appointment-id="${appointment.id}">
                                <i class="fas fa-eye me-1"></i>View Details
                            </button>
                        `}
                    </div>
                </div>
            </div>
        `;
    }
    
    async cancelAppointment(appointmentId) {
        if (!confirm('Are you sure you want to cancel this appointment?')) {
            return;
        }
        
        try {
            const response = await fetch(`/api/appointments/${appointmentId}/cancel`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                showSuccess('Appointment cancelled successfully!');
                this.loadMyAppointments(); // Reload appointments
            } else {
                const data = await response.json();
                showError('Failed to cancel appointment: ' + (data.detail || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error cancelling appointment:', error);
            showError('Network error. Please try again.');
        }
    }
    
    showRescheduleModal(appointmentId) {
        // Create reschedule modal
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.id = 'rescheduleModal';
        modal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Reschedule Appointment</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="rescheduleForm">
                            <div class="mb-3">
                                <label for="newDate" class="form-label">New Date</label>
                                <input type="date" class="form-control" id="newDate" required>
                            </div>
                            <div class="mb-3">
                                <label for="newTime" class="form-label">New Time</label>
                                <input type="time" class="form-control" id="newTime" required>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" onclick="myAppointments.rescheduleAppointment('${appointmentId}')">
                            Reschedule
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Show modal
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
        
        // Remove modal after hiding
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
    
    async rescheduleAppointment(appointmentId) {
        const newDate = document.getElementById('newDate').value;
        const newTime = document.getElementById('newTime').value;
        
        if (!newDate || !newTime) {
            showError('Please select both date and time');
            return;
        }
        
        const newDateTime = `${newDate}T${newTime}`;
        
        try {
            const response = await fetch(`/api/appointments/${appointmentId}/reschedule`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    new_appointment_date: newDateTime
                })
            });
            
            if (response.ok) {
                showSuccess('Appointment rescheduled successfully!');
                bootstrap.Modal.getInstance(document.getElementById('rescheduleModal')).hide();
                this.loadMyAppointments(); // Reload appointments
            } else {
                const data = await response.json();
                showError('Failed to reschedule appointment: ' + (data.detail || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error rescheduling appointment:', error);
            showError('Network error. Please try again.');
        }
    }
    
    viewAppointmentDetails(appointmentId) {
        const appointment = this.appointments.find(apt => apt.id == appointmentId);
        if (!appointment) return;
        
        // Create details modal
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
                        ${this.renderAppointmentDetails(appointment)}
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Show modal
        const bootstrapModal = new bootstrap.Modal(modal);
        bootstrapModal.show();
        
        // Remove modal after hiding
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
    
    renderAppointmentDetails(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        
        return `
            <div class="appointment-details-full">
                <div class="row">
                    <div class="col-md-6">
                        <h6>Appointment Information</h6>
                        <div class="detail-group">
                            <label>Date:</label>
                            <span>${this.formatDate(appointmentDate)}</span>
                        </div>
                        <div class="detail-group">
                            <label>Time:</label>
                            <span>${this.formatTime(appointmentDate)}</span>
                        </div>
                        <div class="detail-group">
                            <label>Status:</label>
                            <span class="status-badge ${appointment.status}">${appointment.status}</span>
                        </div>
                        <div class="detail-group">
                            <label>Location:</label>
                            <span>${appointment.location || 'Hospital'}</span>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <h6>Doctor Information</h6>
                        <div class="detail-group">
                            <label>Name:</label>
                            <span>Dr. ${appointment.doctor_name}</span>
                        </div>
                        <div class="detail-group">
                            <label>Specialty:</label>
                            <span>${appointment.doctor_specialty}</span>
                        </div>
                        <div class="detail-group">
                            <label>License:</label>
                            <span>${appointment.doctor_license || 'N/A'}</span>
                        </div>
                    </div>
                </div>
                <div class="row mt-3">
                    <div class="col-12">
                        <h6>Notes</h6>
                        <p>${appointment.notes || 'No additional notes'}</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    formatDate(date) {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    formatTime(date) {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// Initialize my appointments when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.myAppointments = new MyAppointments();
});

// Export to global scope
window.MyAppointments = MyAppointments;

// Global function for loading my appointments
async function loadMyAppointments() {
    if (window.myAppointments) {
        await window.myAppointments.loadMyAppointments();
    }
}

// Helper functions
function showError(message) {
    // Create error notification
    const notification = document.createElement('div');
    notification.className = 'alert alert-danger notification';
    notification.innerHTML = `
        <i class="fas fa-exclamation-triangle me-2"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}
