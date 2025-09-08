// Profile page functionality

async function loadProfileData() {
    const profileContent = document.getElementById('profileContent');
    if (!profileContent) return;

    // Show loading state
    profileContent.innerHTML = `
        <div class="col-12 text-center">
            <div class="futuristic-loader large">
                <div class="spinner"></div>
            </div>
            <p class="mt-3">Loading profile...</p>
        </div>
    `;

    try {
        const userData = await fetchUserProfile();
        renderProfileForm(profileContent, userData);
    } catch (error) {
        console.error('Error loading profile:', error);
        profileContent.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Failed to load profile. Please try again.
                </div>
            </div>
        `;
    }
}

async function fetchUserProfile() {
    try {
        const response = await fetch('/api/auth/me', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        if (response.ok) {
            return await response.json();
        }
        throw new Error('Failed to fetch user profile');
    } catch (error) {
        console.error('Error fetching user profile:', error);
        return currentUser || {};
    }
}

function renderProfileForm(container, userData) {
    container.innerHTML = `
        <div class="col-12">
            <div class="profile-form">
                <form id="profileForm">
                    <!-- Personal Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-user"></i>
                            Personal Information
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="fullName" class="form-label">
                                    <i class="fas fa-user"></i>Full Name
                                </label>
                                <input type="text" class="form-control" id="fullName" name="full_name" 
                                       value="${userData.full_name || ''}" required>
                            </div>
                            <div class="form-group">
                                <label for="email" class="form-label">
                                    <i class="fas fa-envelope"></i>Email
                                </label>
                                <input type="email" class="form-control" id="email" name="email" 
                                       value="${userData.email || ''}" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="phone" class="form-label">
                                    <i class="fas fa-phone"></i>Phone Number
                                </label>
                                <input type="tel" class="form-control" id="phone" name="phone" 
                                       value="${userData.phone || ''}">
                            </div>
                            <div class="form-group">
                                <label for="dateOfBirth" class="form-label">
                                    <i class="fas fa-birthday-cake"></i>Date of Birth
                                </label>
                                <input type="date" class="form-control" id="dateOfBirth" name="date_of_birth" 
                                       value="${userData.date_of_birth || ''}">
                            </div>
                        </div>
                    </div>

                    <!-- Address Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-map-marker-alt"></i>
                            Address Information
                        </div>
                        <div class="form-group">
                            <label for="address" class="form-label">
                                <i class="fas fa-home"></i>Street Address
                            </label>
                            <input type="text" class="form-control" id="address" name="address" 
                                   value="${userData.address || ''}">
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="city" class="form-label">
                                    <i class="fas fa-city"></i>City
                                </label>
                                <input type="text" class="form-control" id="city" name="city" 
                                       value="${userData.city || ''}">
                            </div>
                            <div class="form-group">
                                <label for="state" class="form-label">
                                    <i class="fas fa-map"></i>State/Province
                                </label>
                                <input type="text" class="form-control" id="state" name="state" 
                                       value="${userData.state || ''}">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="zipCode" class="form-label">
                                    <i class="fas fa-mail-bulk"></i>ZIP/Postal Code
                                </label>
                                <input type="text" class="form-control" id="zipCode" name="zip_code" 
                                       value="${userData.zip_code || ''}">
                            </div>
                            <div class="form-group">
                                <label for="country" class="form-label">
                                    <i class="fas fa-globe"></i>Country
                                </label>
                                <input type="text" class="form-control" id="country" name="country" 
                                       value="${userData.country || ''}">
                            </div>
                        </div>
                    </div>

                    <!-- Medical Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-notes-medical"></i>
                            Medical Information
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="bloodType" class="form-label">
                                    <i class="fas fa-tint"></i>Blood Type
                                </label>
                                <select class="form-select" id="bloodType" name="blood_type">
                                    <option value="">Select blood type...</option>
                                    <option value="A+" ${userData.blood_type === 'A+' ? 'selected' : ''}>A+</option>
                                    <option value="A-" ${userData.blood_type === 'A-' ? 'selected' : ''}>A-</option>
                                    <option value="B+" ${userData.blood_type === 'B+' ? 'selected' : ''}>B+</option>
                                    <option value="B-" ${userData.blood_type === 'B-' ? 'selected' : ''}>B-</option>
                                    <option value="AB+" ${userData.blood_type === 'AB+' ? 'selected' : ''}>AB+</option>
                                    <option value="AB-" ${userData.blood_type === 'AB-' ? 'selected' : ''}>AB-</option>
                                    <option value="O+" ${userData.blood_type === 'O+' ? 'selected' : ''}>O+</option>
                                    <option value="O-" ${userData.blood_type === 'O-' ? 'selected' : ''}>O-</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="emergencyContact" class="form-label">
                                    <i class="fas fa-phone-alt"></i>Emergency Contact
                                </label>
                                <input type="tel" class="form-control" id="emergencyContact" name="emergency_contact" 
                                       value="${userData.emergency_contact || ''}">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="allergies" class="form-label">
                                <i class="fas fa-allergies"></i>Allergies
                            </label>
                            <textarea class="form-control form-textarea" id="allergies" name="allergies" 
                                      placeholder="List any allergies..." rows="3">${userData.allergies || ''}</textarea>
                        </div>
                        <div class="form-group">
                            <label for="medicalHistory" class="form-label">
                                <i class="fas fa-history"></i>Medical History
                            </label>
                            <textarea class="form-control form-textarea" id="medicalHistory" name="medical_history" 
                                      placeholder="Any relevant medical history..." rows="4">${userData.medical_history || ''}</textarea>
                        </div>
                    </div>

                    <!-- Account Settings Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-cog"></i>
                            Account Settings
                        </div>
                        <div class="form-group">
                            <label for="currentPassword" class="form-label">
                                <i class="fas fa-lock"></i>Current Password
                            </label>
                            <input type="password" class="form-control" id="currentPassword" name="current_password" 
                                   placeholder="Enter current password to make changes">
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="newPassword" class="form-label">
                                    <i class="fas fa-key"></i>New Password
                                </label>
                                <input type="password" class="form-control" id="newPassword" name="new_password" 
                                       placeholder="Enter new password">
                            </div>
                            <div class="form-group">
                                <label for="confirmPassword" class="form-label">
                                    <i class="fas fa-key"></i>Confirm New Password
                                </label>
                                <input type="password" class="form-control" id="confirmPassword" name="confirm_password" 
                                       placeholder="Confirm new password">
                            </div>
                        </div>
                    </div>

                    <!-- Submit Button -->
                    <div class="text-center">
                        <button type="submit" class="save-btn" id="saveProfileBtn">
                            <i class="fas fa-save"></i>
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Add form submit handler
    const form = document.getElementById('profileForm');
    if (form) {
        form.addEventListener('submit', handleProfileSubmit);
    }
}

async function handleProfileSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('saveProfileBtn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<div class="loading-spinner"></div> Saving Changes...';
    submitBtn.disabled = true;
    
    try {
        const formData = new FormData(e.target);
        const profileData = Object.fromEntries(formData.entries());
        
        // Validate password change
        if (profileData.new_password || profileData.confirm_password) {
            if (!profileData.current_password) {
                throw new Error('Current password is required to change password');
            }
            if (profileData.new_password !== profileData.confirm_password) {
                throw new Error('New passwords do not match');
            }
        }
        
        // Remove empty password fields if not changing password
        if (!profileData.new_password) {
            delete profileData.current_password;
            delete profileData.new_password;
            delete profileData.confirm_password;
        }
        
        const response = await fetch('/api/auth/update-profile', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(profileData)
        });
        
        if (response.ok) {
            const result = await response.json();
            
            // Update current user data
            if (result.user) {
                currentUser = { ...currentUser, ...result.user };
                localStorage.setItem('userData', JSON.stringify(currentUser));
            }
            
            alert('Profile updated successfully!');
        } else {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to update profile');
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        alert(error.message || 'Failed to update profile. Please try again.');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Export functions to global scope
window.loadProfileData = loadProfileData;
