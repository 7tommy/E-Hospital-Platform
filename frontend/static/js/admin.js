// Admin dashboard functionality

async function loadAdminDashboardData() {
    const adminDashboardContent = document.getElementById('adminDashboardContent');
    if (!adminDashboardContent) return;

    // Show loading state
    adminDashboardContent.innerHTML = `
        <div class="col-12 text-center">
            <div class="futuristic-loader large">
                <div class="spinner"></div>
            </div>
            <p class="mt-3">Loading admin dashboard...</p>
        </div>
    `;

    try {
        const [systemStats, recentActivity] = await Promise.all([
            fetchSystemStats(),
            fetchAdminRecentActivity()
        ]);

        renderAdminDashboard(adminDashboardContent, systemStats, recentActivity);
    } catch (error) {
        console.error('Error loading admin dashboard:', error);
        adminDashboardContent.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Failed to load admin dashboard. Please try again.
                </div>
            </div>
        `;
    }
}

async function fetchSystemStats() {
    try {
        const response = await fetch('/api/admin/stats', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            return await response.json();
        }
        
        // If API fails, return sample data
        console.warn('API failed, using sample data');
        return getSampleSystemStats();
    } catch (error) {
        console.error('Error fetching system stats:', error);
        return getSampleSystemStats();
    }
}

function getSampleSystemStats() {
    return {
        total_users: 1250,
        total_doctors: 45,
        total_patients: 1205,
        total_appointments: 3420,
        pending_appointments: 23,
        completed_appointments: 3397,
        system_uptime: "15 days, 8 hours",
        active_sessions: 89
    };
}

async function fetchAdminRecentActivity() {
    // This would typically come from an API
    // For now, we'll return mock data
    return [
        {
            id: 1,
            type: 'user_registration',
            title: 'New patient registered',
            description: 'John Doe registered as a new patient',
            time: '2 hours ago',
            icon: 'fas fa-user-plus'
        },
        {
            id: 2,
            type: 'appointment_created',
            title: 'New appointment booked',
            description: 'Appointment booked with Dr. Smith',
            time: '3 hours ago',
            icon: 'fas fa-calendar-plus'
        },
        {
            id: 3,
            type: 'doctor_registration',
            title: 'New doctor registered',
            description: 'Dr. Johnson added to the system',
            time: '1 day ago',
            icon: 'fas fa-user-md'
        },
        {
            id: 4,
            type: 'system_maintenance',
            title: 'System maintenance completed',
            description: 'Database backup and optimization completed',
            time: '2 days ago',
            icon: 'fas fa-tools'
        }
    ];
}

function renderAdminDashboard(container, systemStats, recentActivity) {
    container.innerHTML = `
        <!-- System Stats -->
        <div class="col-12 mb-4">
            <div class="admin-stats-grid">
                <div class="admin-stat-card">
                    <div class="admin-stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="admin-stat-value">${systemStats.total_users}</div>
                    <div class="admin-stat-label">Total Users</div>
                    <div class="admin-stat-change positive">+12% this month</div>
                </div>
                
                <div class="admin-stat-card">
                    <div class="admin-stat-icon">
                        <i class="fas fa-user-md"></i>
                    </div>
                    <div class="admin-stat-value">${systemStats.total_doctors}</div>
                    <div class="admin-stat-label">Active Doctors</div>
                    <div class="admin-stat-change positive">+3 this week</div>
                </div>
                
                <div class="admin-stat-card">
                    <div class="admin-stat-icon">
                        <i class="fas fa-calendar-check"></i>
                    </div>
                    <div class="admin-stat-value">${systemStats.total_appointments}</div>
                    <div class="admin-stat-label">Total Appointments</div>
                    <div class="admin-stat-change positive">+8% this month</div>
                </div>
                
                <div class="admin-stat-card">
                    <div class="admin-stat-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="admin-stat-value">${systemStats.pending_appointments}</div>
                    <div class="admin-stat-label">Pending Appointments</div>
                    <div class="admin-stat-change negative">+5 today</div>
                </div>
            </div>
        </div>

        <!-- Admin Actions -->
        <div class="col-12 mb-4">
            <div class="admin-actions">
                <div class="admin-actions-title">
                    <i class="fas fa-cogs"></i>
                    Quick Actions
                </div>
                <div class="admin-actions-grid">
                    <a href="#" onclick="showAdminRegisterDoctor()" class="admin-action-btn">
                        <i class="fas fa-user-md"></i>
                        <h4>Register Doctor</h4>
                        <p>Add new medical professionals</p>
                    </a>
                    
                    <a href="#" onclick="showUserManagement()" class="admin-action-btn">
                        <i class="fas fa-users-cog"></i>
                        <h4>Manage Users</h4>
                        <p>View and manage user accounts</p>
                    </a>
                    
                    <a href="#" onclick="showSystemReports()" class="admin-action-btn">
                        <i class="fas fa-chart-bar"></i>
                        <h4>System Reports</h4>
                        <p>Generate detailed reports</p>
                    </a>
                    
                    <a href="#" onclick="showSystemSettings()" class="admin-action-btn">
                        <i class="fas fa-cog"></i>
                        <h4>System Settings</h4>
                        <p>Configure system parameters</p>
                    </a>
                </div>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="col-12">
            <div class="admin-recent-activity">
                <h3 class="mb-3">
                    <i class="fas fa-history me-2"></i>
                    Recent System Activity
                </h3>
                ${renderAdminRecentActivity(recentActivity)}
            </div>
        </div>
    `;
}

function renderAdminRecentActivity(activities) {
    if (activities.length === 0) {
        return '<p class="text-muted">No recent activity</p>';
    }

    return activities.map(activity => `
        <div class="admin-activity-item">
            <div class="admin-activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="admin-activity-content">
                <div class="admin-activity-title">${activity.title}</div>
                <div class="admin-activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// Admin Register Doctor functionality
async function loadAdminRegisterDoctorForm() {
    const adminRegisterDoctorContent = document.getElementById('adminRegisterDoctorContent');
    if (!adminRegisterDoctorContent) return;

    adminRegisterDoctorContent.innerHTML = `
        <div class="col-12">
            <div class="appointment-form">
                <form id="adminRegisterDoctorForm">
                    <!-- Doctor Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-user-md"></i>
                            Doctor Information
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="doctorName" class="form-label">
                                    <i class="fas fa-user"></i>Full Name
                                </label>
                                <input type="text" class="form-control" id="doctorName" name="name" required>
                            </div>
                            <div class="form-group">
                                <label for="doctorEmail" class="form-label">
                                    <i class="fas fa-envelope"></i>Email
                                </label>
                                <input type="email" class="form-control" id="doctorEmail" name="email" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="doctorPassword" class="form-label">
                                    <i class="fas fa-lock"></i>Password
                                </label>
                                <input type="password" class="form-control" id="doctorPassword" name="password" required>
                            </div>
                            <div class="form-group">
                                <label for="doctorSpecialty" class="form-label">
                                    <i class="fas fa-stethoscope"></i>Specialty
                                </label>
                                <input type="text" class="form-control" id="doctorSpecialty" name="specialty" required>
                            </div>
                        </div>
                    </div>

                    <!-- Professional Details Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-certificate"></i>
                            Professional Details
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="licenseNumber" class="form-label">
                                    <i class="fas fa-id-card"></i>License Number
                                </label>
                                <input type="text" class="form-control" id="licenseNumber" name="license_number" required>
                            </div>
                            <div class="form-group">
                                <label for="experience" class="form-label">
                                    <i class="fas fa-clock"></i>Years of Experience
                                </label>
                                <input type="number" class="form-control" id="experience" name="experience" min="0" max="50">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="education" class="form-label">
                                <i class="fas fa-graduation-cap"></i>Education
                            </label>
                            <input type="text" class="form-control" id="education" name="education" 
                                   placeholder="e.g., MD - Harvard Medical School">
                        </div>
                        <div class="form-group">
                            <label for="certifications" class="form-label">
                                <i class="fas fa-certificate"></i>Certifications
                            </label>
                            <input type="text" class="form-control" id="certifications" name="certifications" 
                                   placeholder="e.g., Board Certified in Cardiology">
                        </div>
                    </div>

                    <!-- Contact & Availability Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-phone"></i>
                            Contact & Availability
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="phoneNumber" class="form-label">
                                    <i class="fas fa-phone"></i>Phone Number
                                </label>
                                <input type="tel" class="form-control" id="phoneNumber" name="phone_number">
                            </div>
                            <div class="form-group">
                                <label for="consultationFee" class="form-label">
                                    <i class="fas fa-dollar-sign"></i>Consultation Fee
                                </label>
                                <input type="number" class="form-control" id="consultationFee" name="consultation_fee" 
                                       min="0" step="0.01" placeholder="0.00">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="availability" class="form-label">
                                <i class="fas fa-calendar-alt"></i>Availability
                            </label>
                            <input type="text" class="form-control" id="availability" name="availability" 
                                   placeholder="e.g., Mon-Fri 9AM-5PM">
                        </div>
                        <div class="form-group">
                            <label for="location" class="form-label">
                                <i class="fas fa-map-marker-alt"></i>Location
                            </label>
                            <input type="text" class="form-control" id="location" name="location" 
                                   placeholder="e.g., Downtown Medical Center">
                        </div>
                    </div>

                    <!-- Additional Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-info-circle"></i>
                            Additional Information
                        </div>
                        <div class="form-group">
                            <label for="description" class="form-label">
                                <i class="fas fa-edit"></i>Professional Description
                            </label>
                            <textarea class="form-control form-textarea" id="description" name="description" 
                                      placeholder="Brief description of the doctor's expertise and approach..." rows="4"></textarea>
                        </div>
                    </div>

                    <!-- Submit Button -->
                    <div class="text-center">
                        <button type="submit" class="submit-btn" id="submitDoctorBtn">
                            <i class="fas fa-user-plus"></i>
                            Register Doctor
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Add form submit handler
    const form = document.getElementById('adminRegisterDoctorForm');
    if (form) {
        form.addEventListener('submit', handleAdminRegisterDoctorSubmit);
    }
}

async function handleAdminRegisterDoctorSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitDoctorBtn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<div class="loading-spinner"></div> Registering Doctor...';
    submitBtn.disabled = true;
    
    try {
        const formData = new FormData(e.target);
        const doctorData = Object.fromEntries(formData.entries());
        
        const response = await fetch('/api/admin/register-doctor', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(doctorData)
        });
        
        if (response.ok) {
            const result = await response.json();
            alert('Doctor registered successfully!');
            showAdminDashboard();
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to register doctor');
        }
    } catch (error) {
        console.error('Error registering doctor:', error);
        alert('Failed to register doctor. Please try again.');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Placeholder functions for other admin features
function showUserManagement() {
    alert('User management feature coming soon!');
}

function showSystemReports() {
    alert('System reports feature coming soon!');
}

function showSystemSettings() {
    alert('System settings feature coming soon!');
}

// Export functions to global scope
window.loadAdminDashboardData = loadAdminDashboardData;
window.loadAdminRegisterDoctorForm = loadAdminRegisterDoctorForm;
