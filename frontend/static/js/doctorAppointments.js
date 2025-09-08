// Doctor Appointments functionality

class DoctorAppointments {
    constructor() {
        this.appointments = [];
        this.isLoading = false;
        this.currentFilter = 'all';
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Add event listeners for appointment actions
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
            
            if (e.target.classList.contains('filter-btn')) {
                const filter = e.target.dataset.filter;
                this.filterAppointments(filter);
            }
            
            if (e.target.classList.contains('export-appointments-btn')) {
                this.exportAppointments();
            }
        });
    }
    
    async loadDoctorAppointmentsData() {
        const content = document.getElementById('doctorAppointmentsContent');
        if (!content) return;
        
        this.isLoading = true;
        showFullPageLoader('Loading appointments...');
        
        try {
            const response = await fetch('/api/appointments/doctor-appointments', {
                headers: {
                    'Authorization': `Bearer ${window.authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                this.appointments = await response.json();
                this.renderDoctorAppointments();
            } else {
                console.error('Failed to load appointments');
                this.renderDoctorAppointments([]);
            }
        } catch (error) {
            console.error('Error loading appointments:', error);
            this.renderDoctorAppointments([]);
        } finally {
            this.isLoading = false;
            hideFullPageLoader();
        }
    }
    
    renderDoctorAppointments(appointments = this.appointments) {
        const content = document.getElementById('doctorAppointmentsContent');
        if (!content) return;
        
        const filteredAppointments = this.getFilteredAppointments(appointments);
        const stats = this.calculateStats(appointments);
        
        content.innerHTML = `
            <div class="col-12">
                <!-- Header with Actions -->
                <div class="appointments-header mb-4">
                    <div class="row align-items-center">
                        <div class="col-md-6">
                            <h2>Manage Appointments</h2>
                            <p class="text-muted">View and manage your patient appointments</p>
                        </div>
                        <div class="col-md-6 text-end">
                            <button class="btn btn-outline-primary me-2 export-appointments-btn">
                                <i class="fas fa-download me-1"></i>Export
                            </button>
                            <button class="btn btn-primary" onclick="showDoctorDashboard()">
                                <i class="fas fa-tachometer-alt me-1"></i>Dashboard
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Stats Cards -->
                <div class="row mb-4">
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card total">
                            <div class="stats-icon">
                                <i class="fas fa-calendar-alt"></i>
                            </div>
                            <div class="stats-content">
                                <h4>${stats.total}</h4>
                                <p>Total</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card today">
                            <div class="stats-icon">
                                <i class="fas fa-calendar-day"></i>
                            </div>
                            <div class="stats-content">
                                <h4>${stats.today}</h4>
                                <p>Today</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card upcoming">
                            <div class="stats-icon">
                                <i class="fas fa-calendar-week"></i>
                            </div>
                            <div class="stats-content">
                                <h4>${stats.upcoming}</h4>
                                <p>Upcoming</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card pending">
                            <div class="stats-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="stats-content">
                                <h4>${stats.pending}</h4>
                                <p>Pending</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card completed">
                            <div class="stats-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <div class="stats-content">
                                <h4>${stats.completed}</h4>
                                <p>Completed</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-2 col-sm-6 mb-3">
                        <div class="stats-card cancelled">
                            <div class="stats-icon">
                                <i class="fas fa-times-circle"></i>
                            </div>
                            <div class="stats-content">
                                <h4>${stats.cancelled}</h4>
                                <p>Cancelled</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Filters -->
                <div class="filters-section mb-4">
                    <div class="row">
                        <div class="col-md-8">
                            <div class="filter-buttons">
                                <button class="btn btn-outline-primary filter-btn ${this.currentFilter === 'all' ? 'active' : ''}" data-filter="all">
                                    All (${stats.total})
                                </button>
                                <button class="btn btn-outline-primary filter-btn ${this.currentFilter === 'today' ? 'active' : ''}" data-filter="today">
                                    Today (${stats.today})
                                </button>
                                <button class="btn btn-outline-primary filter-btn ${this.currentFilter === 'upcoming' ? 'active' : ''}" data-filter="upcoming">
                                    Upcoming (${stats.upcoming})
                                </button>
                                <button class="btn btn-outline-warning filter-btn ${this.currentFilter === 'pending' ? 'active' : ''}" data-filter="pending">
                                    Pending (${stats.pending})
                                </button>
                                <button class="btn btn-outline-success filter-btn ${this.currentFilter === 'completed' ? 'active' : ''}" data-filter="completed">
                                    Completed (${stats.completed})
                                </button>
                                <button class="btn btn-outline-danger filter-btn ${this.currentFilter === 'cancelled' ? 'active' : ''}" data-filter="cancelled">
                                    Cancelled (${stats.cancelled})
                                </button>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="search-box">
                                <input type="text" class="form-control" id="appointmentSearch" placeholder="Search patients...">
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Appointments List -->
                <div class="appointments-list">
                    ${this.renderAppointmentsList(filteredAppointments)}
                </div>
            </div>
        `;
        
        // Add search functionality
        const searchInput = document.getElementById('appointmentSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchAppointments(e.target.value);
            });
        }
    }
    
    renderAppointmentsList(appointments) {
        if (!appointments || appointments.length === 0) {
            return `
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <i class="fas fa-calendar-times"></i>
                    </div>
                    <h3>No Appointments Found</h3>
                    <p>No appointments match your current filter.</p>
                </div>
            `;
        }
        
        return `
            <div class="row">
                ${appointments.map(appointment => this.renderAppointmentCard(appointment)).join('')}
            </div>
        `;
    }
    
    renderAppointmentCard(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        const isToday = this.isToday(appointmentDate);
        const isUpcoming = appointmentDate > new Date();
        const isPast = appointmentDate <= new Date();
        
        let statusClass = '';
        let statusIcon = '';
        let statusText = '';
        
        switch (appointment.status) {
            case 'confirmed':
                if (isToday) {
                    statusClass = 'today';
                    statusIcon = 'fas fa-calendar-day';
                    statusText = 'Today';
                } else if (isUpcoming) {
                    statusClass = 'upcoming';
                    statusIcon = 'fas fa-calendar-check';
                    statusText = 'Upcoming';
                } else {
                    statusClass = 'completed';
                    statusIcon = 'fas fa-check-circle';
                    statusText = 'Completed';
                }
                break;
            case 'pending':
                statusClass = 'pending';
                statusIcon = 'fas fa-clock';
                statusText = 'Pending';
                break;
            case 'cancelled':
                statusClass = 'cancelled';
                statusIcon = 'fas fa-times-circle';
                statusText = 'Cancelled';
                break;
            default:
                statusClass = 'default';
                statusIcon = 'fas fa-calendar';
                statusText = appointment.status;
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
                        <div class="patient-info">
                            <div class="patient-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="patient-details">
                                <h5>${appointment.patient_name}</h5>
                                <p class="text-muted">${appointment.patient_email || 'No email'}</p>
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
                        <button class="btn btn-outline-primary btn-sm view-appointment-details-btn" data-appointment-id="${appointment.id}">
                            <i class="fas fa-eye me-1"></i>View Details
                        </button>
                        
                        ${appointment.status === 'confirmed' && isUpcoming ? `
                            <button class="btn btn-success btn-sm update-appointment-status-btn" data-appointment-id="${appointment.id}" data-status="completed">
                                <i class="fas fa-check me-1"></i>Complete
                            </button>
                        ` : ''}
                        
                        ${appointment.status === 'pending' ? `
                            <button class="btn btn-success btn-sm update-appointment-status-btn" data-appointment-id="${appointment.id}" data-status="confirmed">
                                <i class="fas fa-check me-1"></i>Confirm
                            </button>
                            <button class="btn btn-danger btn-sm update-appointment-status-btn" data-appointment-id="${appointment.id}" data-status="cancelled">
                                <i class="fas fa-times me-1"></i>Reject
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }
    
    getFilteredAppointments(appointments) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        switch (this.currentFilter) {
            case 'today':
                return appointments.filter(apt => 
                    apt.appointment_date.startsWith(todayStr)
                );
            case 'upcoming':
                return appointments.filter(apt => 
                    new Date(apt.appointment_date) > today && apt.status === 'confirmed'
                );
            case 'pending':
                return appointments.filter(apt => apt.status === 'pending');
            case 'completed':
                return appointments.filter(apt => apt.status === 'completed');
            case 'cancelled':
                return appointments.filter(apt => apt.status === 'cancelled');
            default:
                return appointments;
        }
    }
    
    calculateStats(appointments) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        const todayAppointments = appointments.filter(apt => 
            apt.appointment_date.startsWith(todayStr)
        );
        
        const upcomingAppointments = appointments.filter(apt => 
            new Date(apt.appointment_date) > today && apt.status === 'confirmed'
        );
        
        const pendingAppointments = appointments.filter(apt => apt.status === 'pending');
        const completedAppointments = appointments.filter(apt => apt.status === 'completed');
        const cancelledAppointments = appointments.filter(apt => apt.status === 'cancelled');
        
        return {
            total: appointments.length,
            today: todayAppointments.length,
            upcoming: upcomingAppointments.length,
            pending: pendingAppointments.length,
            completed: completedAppointments.length,
            cancelled: cancelledAppointments.length
        };
    }
    
    filterAppointments(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        
        // Re-render appointments
        this.renderDoctorAppointments();
    }
    
    searchAppointments(query) {
        const searchTerm = query.toLowerCase();
        const appointmentCards = document.querySelectorAll('.appointment-card');
        
        appointmentCards.forEach(card => {
            const patientName = card.querySelector('.patient-details h5').textContent.toLowerCase();
            const patientEmail = card.querySelector('.patient-details p').textContent.toLowerCase();
            
            if (patientName.includes(searchTerm) || patientEmail.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    async viewAppointmentDetails(appointmentId) {
        try {
            const response = await fetch(`/api/appointments/${appointmentId}`, {
                headers: {
                    'Authorization': `Bearer ${window.authToken}`,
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
                                <div class="detail-group">
                                    <label>Location:</label>
                                    <span>${appointment.location || 'Hospital'}</span>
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
                        ${this.renderActionButtons(appointment)}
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
    
    renderActionButtons(appointment) {
        const appointmentDate = new Date(appointment.appointment_date);
        const isUpcoming = appointmentDate > new Date();
        
        let buttons = '';
        
        if (appointment.status === 'pending') {
            buttons += `
                <button type="button" class="btn btn-success" onclick="doctorAppointments.updateAppointmentStatus('${appointment.id}', 'confirmed')">
                    Confirm Appointment
                </button>
                <button type="button" class="btn btn-danger" onclick="doctorAppointments.updateAppointmentStatus('${appointment.id}', 'cancelled')">
                    Reject Appointment
                </button>
            `;
        } else if (appointment.status === 'confirmed' && isUpcoming) {
            buttons += `
                <button type="button" class="btn btn-success" onclick="doctorAppointments.updateAppointmentStatus('${appointment.id}', 'completed')">
                    Mark as Completed
                </button>
            `;
        }
        
        return buttons;
    }
    
    async updateAppointmentStatus(appointmentId, status) {
        try {
            const response = await fetch(`/api/appointments/${appointmentId}/status`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${window.authToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status })
            });
            
            if (response.ok) {
                showSuccess(`Appointment ${status} successfully`);
                this.loadDoctorAppointmentsData(); // Reload appointments
                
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
    
    exportAppointments() {
        const filteredAppointments = this.getFilteredAppointments(this.appointments);
        
        if (filteredAppointments.length === 0) {
            showError('No appointments to export');
            return;
        }
        
        // Create CSV content
        const csvContent = this.createCSVContent(filteredAppointments);
        
        // Download CSV file
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `appointments_${this.currentFilter}_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showSuccess('Appointments exported successfully!');
    }
    
    createCSVContent(appointments) {
        const headers = ['Patient Name', 'Email', 'Phone', 'Date', 'Time', 'Status', 'Location', 'Notes'];
        const rows = appointments.map(apt => {
            const date = new Date(apt.appointment_date);
            return [
                apt.patient_name,
                apt.patient_email || '',
                apt.patient_phone || '',
                date.toLocaleDateString(),
                date.toLocaleTimeString(),
                apt.status,
                apt.location || '',
                apt.notes || ''
            ];
        });
        
        return [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    }
    
    isToday(date) {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    }
    
    formatDate(date) {
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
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

// Initialize doctor appointments when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.doctorAppointments = new DoctorAppointments();
});

// Export to global scope
window.DoctorAppointments = DoctorAppointments;
