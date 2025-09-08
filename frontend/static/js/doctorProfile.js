// Doctor Profile functionality

class DoctorProfile {
    constructor() {
        this.profileData = null;
        this.isLoading = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Add event listeners for profile actions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('save-profile-btn')) {
                this.handleProfileUpdate();
            }
            
            if (e.target.classList.contains('edit-profile-btn')) {
                this.enableEditing();
            }
            
            if (e.target.classList.contains('cancel-edit-btn')) {
                this.cancelEditing();
            }
        });
    }
    
    async loadDoctorProfileData() {
        const content = document.getElementById('doctorProfileContent');
        if (!content) return;
        
        this.isLoading = true;
        showFullPageLoader('Loading your profile...');
        
        try {
            const response = await fetch('/api/doctors/profile', {
                headers: {
                    'Authorization': `Bearer ${window.authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                this.profileData = await response.json();
                this.renderDoctorProfile();
            } else {
                console.error('Failed to load doctor profile');
                this.renderDoctorProfile();
            }
        } catch (error) {
            console.error('Error loading doctor profile:', error);
            this.renderDoctorProfile();
        } finally {
            this.isLoading = false;
            hideFullPageLoader();
        }
    }
    
    renderDoctorProfile() {
        const content = document.getElementById('doctorProfileContent');
        if (!content) return;
        
        const profile = this.profileData || {};
        
        content.innerHTML = `
            <div class="col-12">
                <div class="profile-container">
                    <!-- Profile Header -->
                    <div class="profile-header mb-4">
                        <div class="row align-items-center">
                            <div class="col-md-8">
                                <h2>Doctor Profile</h2>
                                <p class="text-muted">Manage your professional information and credentials</p>
                            </div>
                            <div class="col-md-4 text-end">
                                <button class="btn btn-primary edit-profile-btn" id="editProfileBtn">
                                    <i class="fas fa-edit me-2"></i>Edit Profile
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Profile Form -->
                    <div class="profile-form-container">
                        <form id="doctorProfileForm">
                            <div class="row">
                                <!-- Personal Information -->
                                <div class="col-md-6">
                                    <div class="form-section">
                                        <h4>
                                            <i class="fas fa-user-md me-2"></i>
                                            Personal Information
                                        </h4>
                                        
                                        <div class="mb-3">
                                            <label for="doctorName" class="form-label">Full Name</label>
                                            <input 
                                                type="text" 
                                                class="form-control" 
                                                id="doctorName" 
                                                name="name"
                                                value="${profile.name || ''}"
                                                readonly
                                            />
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorEmail" class="form-label">Email Address</label>
                                            <input 
                                                type="email" 
                                                class="form-control" 
                                                id="doctorEmail" 
                                                name="email"
                                                value="${profile.email || ''}"
                                                readonly
                                            />
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorPhone" class="form-label">Phone Number</label>
                                            <input 
                                                type="tel" 
                                                class="form-control" 
                                                id="doctorPhone" 
                                                name="phone_number"
                                                value="${profile.phone_number || ''}"
                                                readonly
                                            />
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorLocation" class="form-label">Location</label>
                                            <input 
                                                type="text" 
                                                class="form-control" 
                                                id="doctorLocation" 
                                                name="location"
                                                value="${profile.location || ''}"
                                                readonly
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Professional Information -->
                                <div class="col-md-6">
                                    <div class="form-section">
                                        <h4>
                                            <i class="fas fa-certificate me-2"></i>
                                            Professional Information
                                        </h4>
                                        
                                        <div class="mb-3">
                                            <label for="doctorSpecialty" class="form-label">Specialty</label>
                                            <input 
                                                type="text" 
                                                class="form-control" 
                                                id="doctorSpecialty" 
                                                name="specialty"
                                                value="${profile.specialty || ''}"
                                                readonly
                                            />
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorLicense" class="form-label">License Number</label>
                                            <input 
                                                type="text" 
                                                class="form-control" 
                                                id="doctorLicense" 
                                                name="license_number"
                                                value="${profile.license_number || ''}"
                                                readonly
                                            />
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorExperience" class="form-label">Years of Experience</label>
                                            <input 
                                                type="number" 
                                                class="form-control" 
                                                id="doctorExperience" 
                                                name="experience"
                                                value="${profile.experience || ''}"
                                                readonly
                                            />
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorConsultationFee" class="form-label">Consultation Fee</label>
                                            <div class="input-group">
                                                <span class="input-group-text">$</span>
                                                <input 
                                                    type="number" 
                                                    class="form-control" 
                                                    id="doctorConsultationFee" 
                                                    name="consultation_fee"
                                                    value="${profile.consultation_fee || ''}"
                                                    readonly
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Education & Certifications -->
                            <div class="row mt-4">
                                <div class="col-12">
                                    <div class="form-section">
                                        <h4>
                                            <i class="fas fa-graduation-cap me-2"></i>
                                            Education & Certifications
                                        </h4>
                                        
                                        <div class="mb-3">
                                            <label for="doctorEducation" class="form-label">Education</label>
                                            <textarea 
                                                class="form-control" 
                                                id="doctorEducation" 
                                                name="education"
                                                rows="3"
                                                readonly
                                            >${profile.education || ''}</textarea>
                                        </div>
                                        
                                        <div class="mb-3">
                                            <label for="doctorCertifications" class="form-label">Certifications</label>
                                            <textarea 
                                                class="form-control" 
                                                id="doctorCertifications" 
                                                name="certifications"
                                                rows="3"
                                                readonly
                                            >${profile.certifications || ''}</textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Availability & Description -->
                            <div class="row mt-4">
                                <div class="col-md-6">
                                    <div class="form-section">
                                        <h4>
                                            <i class="fas fa-clock me-2"></i>
                                            Availability
                                        </h4>
                                        
                                        <div class="mb-3">
                                            <label for="doctorAvailability" class="form-label">Availability Schedule</label>
                                            <textarea 
                                                class="form-control" 
                                                id="doctorAvailability" 
                                                name="availability"
                                                rows="4"
                                                readonly
                                            >${profile.availability || ''}</textarea>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="col-md-6">
                                    <div class="form-section">
                                        <h4>
                                            <i class="fas fa-info-circle me-2"></i>
                                            Professional Description
                                        </h4>
                                        
                                        <div class="mb-3">
                                            <label for="doctorDescription" class="form-label">About Me</label>
                                            <textarea 
                                                class="form-control" 
                                                id="doctorDescription" 
                                                name="description"
                                                rows="4"
                                                readonly
                                            >${profile.description || ''}</textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Action Buttons -->
                            <div class="row mt-4">
                                <div class="col-12">
                                    <div class="form-actions">
                                        <button type="button" class="btn btn-primary save-profile-btn" id="saveProfileBtn" style="display: none;">
                                            <i class="fas fa-save me-2"></i>Save Changes
                                        </button>
                                        <button type="button" class="btn btn-secondary cancel-edit-btn" id="cancelEditBtn" style="display: none;">
                                            <i class="fas fa-times me-2"></i>Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }
    
    enableEditing() {
        const form = document.getElementById('doctorProfileForm');
        const inputs = form.querySelectorAll('input, textarea');
        const editBtn = document.getElementById('editProfileBtn');
        const saveBtn = document.getElementById('saveProfileBtn');
        const cancelBtn = document.getElementById('cancelEditBtn');
        
        // Enable all form inputs
        inputs.forEach(input => {
            input.readOnly = false;
            input.classList.add('editing');
        });
        
        // Show/hide buttons
        editBtn.style.display = 'none';
        saveBtn.style.display = 'inline-block';
        cancelBtn.style.display = 'inline-block';
        
        // Focus on first input
        const firstInput = form.querySelector('input:not([readonly])');
        if (firstInput) {
            firstInput.focus();
        }
    }
    
    cancelEditing() {
        const form = document.getElementById('doctorProfileForm');
        const inputs = form.querySelectorAll('input, textarea');
        const editBtn = document.getElementById('editProfileBtn');
        const saveBtn = document.getElementById('saveProfileBtn');
        const cancelBtn = document.getElementById('cancelEditBtn');
        
        // Disable all form inputs
        inputs.forEach(input => {
            input.readOnly = true;
            input.classList.remove('editing');
        });
        
        // Restore original values
        this.restoreOriginalValues();
        
        // Show/hide buttons
        editBtn.style.display = 'inline-block';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
    }
    
    restoreOriginalValues() {
        if (!this.profileData) return;
        
        const form = document.getElementById('doctorProfileForm');
        const fields = [
            'name', 'email', 'phone_number', 'location', 'specialty', 
            'license_number', 'experience', 'consultation_fee', 'education', 
            'certifications', 'availability', 'description'
        ];
        
        fields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (input) {
                input.value = this.profileData[field] || '';
            }
        });
    }
    
    async handleProfileUpdate() {
        const form = document.getElementById('doctorProfileForm');
        const formData = new FormData(form);
        const saveBtn = document.getElementById('saveProfileBtn');
        
        // Validate required fields
        const requiredFields = ['name', 'email', 'specialty', 'license_number'];
        for (const field of requiredFields) {
            const value = formData.get(field);
            if (!value || value.trim() === '') {
                showError(`Please fill in the ${field.replace('_', ' ')} field`);
                return;
            }
        }
        
        // Prepare data
        const updateData = {};
        for (const [key, value] of formData.entries()) {
            updateData[key] = value.trim();
        }
        
        this.isLoading = true;
        showButtonLoader(saveBtn, 'Saving...');
        
        try {
            const response = await fetch('/api/doctors/profile', {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${window.authToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updateData)
            });
            
            if (response.ok) {
                this.profileData = await response.json();
                showSuccess('Profile updated successfully!');
                this.disableEditing();
                this.renderDoctorProfile(); // Refresh the form
            } else {
                const data = await response.json();
                showError('Failed to update profile: ' + (data.detail || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            showError('Network error. Please try again.');
        } finally {
            this.isLoading = false;
            hideButtonLoader(saveBtn);
        }
    }
    
    disableEditing() {
        const form = document.getElementById('doctorProfileForm');
        const inputs = form.querySelectorAll('input, textarea');
        const editBtn = document.getElementById('editProfileBtn');
        const saveBtn = document.getElementById('saveProfileBtn');
        const cancelBtn = document.getElementById('cancelEditBtn');
        
        // Disable all form inputs
        inputs.forEach(input => {
            input.readOnly = true;
            input.classList.remove('editing');
        });
        
        // Show/hide buttons
        editBtn.style.display = 'inline-block';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
    }
    
    // Get profile data
    getProfileData() {
        return this.profileData;
    }
    
    // Check if profile is complete
    isProfileComplete() {
        if (!this.profileData) return false;
        
        const requiredFields = ['name', 'email', 'specialty', 'license_number'];
        return requiredFields.every(field => this.profileData[field]);
    }
}

// Initialize doctor profile when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.doctorProfile = new DoctorProfile();
});

// Export to global scope
window.DoctorProfile = DoctorProfile;
