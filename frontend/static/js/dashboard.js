// Dashboard functionality for patient dashboard

async function loadDashboardData() {
    const dashboardContent = document.getElementById('dashboardContent');
    if (!dashboardContent) return;

    // Show loading state
    dashboardContent.innerHTML = `
        <div class="col-12 text-center">
            <div class="futuristic-loader large">
                <div class="spinner"></div>
            </div>
            <p class="mt-3">Loading dashboard...</p>
        </div>
    `;

    try {
        // Load user data and stats
        const [userData, appointments, recentActivity] = await Promise.all([
            fetchUserData(),
            fetchUserAppointments(),
            fetchRecentActivity()
        ]);

        // Render dashboard content
        renderDashboard(dashboardContent, userData, appointments, recentActivity);
    } catch (error) {
        console.error('Error loading dashboard:', error);
        dashboardContent.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Failed to load dashboard data. Please try again.
                </div>
            </div>
        `;
    }
}

async function fetchUserData() {
    try {
        const response = await fetch('/api/auth/me', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            return await response.json();
        }
        throw new Error('Failed to fetch user data');
    } catch (error) {
        console.error('Error fetching user data:', error);
        return null;
    }
}

async function fetchUserAppointments() {
    try {
        const response = await fetch('/api/appointments/my-appointments', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            return await response.json();
        }
        throw new Error('Failed to fetch appointments');
    } catch (error) {
        console.error('Error fetching appointments:', error);
        return [];
    }
}

async function fetchRecentActivity() {
    // This would typically come from an API
    // For now, we'll return mock data
    return [
        {
            id: 1,
            type: 'appointment',
            title: 'Appointment booked with Dr. Smith',
            time: '2 hours ago',
            icon: 'fas fa-calendar-check'
        },
        {
            id: 2,
            type: 'profile',
            title: 'Profile information updated',
            time: '1 day ago',
            icon: 'fas fa-user-edit'
        },
        {
            id: 3,
            type: 'login',
            title: 'Successfully logged in',
            time: '2 days ago',
            icon: 'fas fa-sign-in-alt'
        }
    ];
}

function renderDashboard(container, userData, appointments, recentActivity) {
    const upcomingAppointments = appointments.filter(apt => 
        new Date(apt.appointment_date) > new Date()
    ).slice(0, 3);

    const completedAppointments = appointments.filter(apt => 
        new Date(apt.appointment_date) <= new Date()
    ).length;

    container.innerHTML = `
        <!-- Stats Cards -->
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="dashboard-card">
                <div class="dashboard-card-icon">
                    <i class="fas fa-calendar-check"></i>
                </div>
                <h3>Total Appointments</h3>
                <div class="dashboard-card-value">${appointments.length}</div>
                <div class="dashboard-card-label">All time</div>
            </div>
        </div>
        
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="dashboard-card">
                <div class="dashboard-card-icon">
                    <i class="fas fa-calendar-alt"></i>
                </div>
                <h3>Upcoming</h3>
                <div class="dashboard-card-value">${upcomingAppointments.length}</div>
                <div class="dashboard-card-label">Next appointments</div>
            </div>
        </div>
        
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="dashboard-card">
                <div class="dashboard-card-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Completed</h3>
                <div class="dashboard-card-value">${completedAppointments}</div>
                <div class="dashboard-card-label">Past appointments</div>
            </div>
        </div>
        
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="dashboard-card">
                <div class="dashboard-card-icon">
                    <i class="fas fa-user-md"></i>
                </div>
                <h3>Doctors Seen</h3>
                <div class="dashboard-card-value">${new Set(appointments.map(apt => apt.doctor_id)).size}</div>
                <div class="dashboard-card-label">Unique doctors</div>
            </div>
        </div>

        <!-- Quick Actions -->
        <div class="col-12 mb-4">
            <div class="quick-actions">
                <div class="row">
                    <div class="col-lg-3 col-md-6 mb-3">
                        <a href="#" onclick="showAppointments()" class="quick-action-btn">
                            <i class="fas fa-calendar-plus"></i>
                            <h4>Book Appointment</h4>
                            <p>Schedule a new consultation</p>
                        </a>
                    </div>
                    
                    <div class="col-lg-3 col-md-6 mb-3">
                        <a href="#" onclick="showMyAppointments()" class="quick-action-btn">
                            <i class="fas fa-calendar-check"></i>
                            <h4>My Appointments</h4>
                            <p>View all your appointments</p>
                        </a>
                    </div>
                    
                    <div class="col-lg-3 col-md-6 mb-3">
                        <a href="#" onclick="showDoctors()" class="quick-action-btn">
                            <i class="fas fa-user-md"></i>
                            <h4>Find Doctors</h4>
                            <p>Browse available specialists</p>
                        </a>
                    </div>
                    
                    <div class="col-lg-3 col-md-6 mb-3">
                        <a href="#" onclick="showProfile()" class="quick-action-btn">
                            <i class="fas fa-user-edit"></i>
                            <h4>Update Profile</h4>
                            <p>Manage your information</p>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- Recent Activity -->
        <div class="col-lg-8 mb-4">
            <div class="recent-activity">
                <h3 class="mb-3">
                    <i class="fas fa-history me-2"></i>
                    Recent Activity
                </h3>
                ${renderRecentActivity(recentActivity)}
            </div>
        </div>

        <!-- Upcoming Appointments -->
        <div class="col-lg-4 mb-4">
            <div class="recent-activity">
                <h3 class="mb-3">
                    <i class="fas fa-calendar-alt me-2"></i>
                    Upcoming Appointments
                </h3>
                ${renderUpcomingAppointments(upcomingAppointments)}
            </div>
        </div>
    `;
}

function renderRecentActivity(activities) {
    if (activities.length === 0) {
        return '<p class="text-muted">No recent activity</p>';
    }

    return activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

function renderUpcomingAppointments(appointments) {
    if (appointments.length === 0) {
        return `
            <p class="text-muted">No upcoming appointments</p>
            <a href="#" onclick="showAppointments()" class="btn btn-primary btn-sm mt-2">
                <i class="fas fa-calendar-plus me-1"></i>
                Book Appointment
            </a>
        `;
    }

    return appointments.map(appointment => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-calendar-check"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${appointment.doctor_name || 'Doctor'}</div>
                <div class="activity-time">${formatDate(appointment.appointment_date)}</div>
            </div>
        </div>
    `).join('') + `
        <div class="text-center mt-3">
            <a href="#" onclick="showMyAppointments()" class="btn btn-outline-primary btn-sm">
                View All
            </a>
        </div>
    `;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Export functions to global scope
window.loadDashboardData = loadDashboardData;
