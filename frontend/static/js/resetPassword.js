// Reset Password functionality

class ResetPassword {
    constructor() {
        this.isLoading = false;
        this.token = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.extractToken();
    }
    
    bindEvents() {
        // Add event listeners for reset password actions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('back-to-login-btn')) {
                showLogin();
            }
        });
    }
    
    extractToken() {
        // Get token from URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        this.token = urlParams.get('token');
        
        if (!this.token) {
            this.showInvalidTokenMessage();
        }
    }
    
    showInvalidTokenMessage() {
        const content = document.getElementById('resetPasswordPage');
        if (!content) return;
        
        content.innerHTML = `
            <div class="auth-page">
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-md-6 col-lg-5">
                            <div class="auth-card">
                                <div class="auth-header text-center">
                                    <div class="error-icon mb-3">
                                        <i class="fas fa-exclamation-triangle"></i>
                                    </div>
                                    <h2>Invalid Reset Link</h2>
                                    <p>The password reset link is invalid or has expired.</p>
                                </div>
                                
                                <div class="auth-body">
                                    <div class="alert alert-warning">
                                        <i class="fas fa-info-circle me-2"></i>
                                        <strong>What happened?</strong>
                                        <ul class="mt-2 mb-0">
                                            <li>The reset link may have expired</li>
                                            <li>The link may be incomplete or corrupted</li>
                                            <li>You may have already used this link</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="text-center">
                                        <button class="btn btn-primary me-2" onclick="showForgotPassword()">
                                            <i class="fas fa-redo me-1"></i>Request New Reset Link
                                        </button>
                                        
                                        <button class="btn btn-secondary back-to-login-btn">
                                            <i class="fas fa-arrow-left me-1"></i>Back to Login
                                        </button>
                                    </div>
                                </div>
                                
                                <div class="auth-footer">
                                    <p class="text-center mb-0">
                                        Remember your password?{' '}
                                        <a href="#" onclick="showLogin()" class="auth-link">
                                            Sign in here
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    async handleResetPassword() {
        const newPassword = document.getElementById('resetPasswordNew').value;
        const confirmPassword = document.getElementById('resetPasswordConfirm').value;
        const resetPasswordButton = document.getElementById('resetPasswordButton');
        const resetPasswordError = document.getElementById('resetPasswordError');
        
        if (!this.token) {
            this.showError(resetPasswordError, 'Invalid reset token');
            return;
        }
        
        if (!newPassword || !confirmPassword) {
            this.showError(resetPasswordError, 'Please fill in all fields');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            this.showError(resetPasswordError, 'Passwords do not match');
            return;
        }
        
        if (newPassword.length < 6) {
            this.showError(resetPasswordError, 'Password must be at least 6 characters long');
            return;
        }
        
        // Additional password validation
        if (!this.validatePassword(newPassword)) {
            this.showError(resetPasswordError, 'Password must contain at least one uppercase letter, one lowercase letter, and one number');
            return;
        }
        
        this.isLoading = true;
        showButtonLoader(resetPasswordButton, 'Resetting...');
        this.hideError(resetPasswordError);
        
        try {
            const response = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    token: this.token,
                    new_password: newPassword
                })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                this.showSuccessMessage();
            } else {
                this.showError(resetPasswordError, data.detail || 'Failed to reset password');
            }
        } catch (error) {
            console.error('Reset password error:', error);
            this.showError(resetPasswordError, 'Network error. Please try again.');
        } finally {
            this.isLoading = false;
            hideButtonLoader(resetPasswordButton);
        }
    }
    
    showSuccessMessage() {
        const content = document.getElementById('resetPasswordPage');
        if (!content) return;
        
        content.innerHTML = `
            <div class="auth-page">
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-md-6 col-lg-5">
                            <div class="auth-card">
                                <div class="auth-header text-center">
                                    <div class="success-icon mb-3">
                                        <i class="fas fa-check-circle"></i>
                                    </div>
                                    <h2>Password Reset Successful!</h2>
                                    <p>Your password has been successfully reset.</p>
                                </div>
                                
                                <div class="auth-body">
                                    <div class="alert alert-success">
                                        <i class="fas fa-info-circle me-2"></i>
                                        <strong>Next Steps:</strong>
                                        <ul class="mt-2 mb-0">
                                            <li>You can now sign in with your new password</li>
                                            <li>Make sure to keep your password secure</li>
                                            <li>Consider enabling two-factor authentication</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="text-center">
                                        <button class="btn btn-primary" onclick="showLogin()">
                                            <i class="fas fa-sign-in-alt me-1"></i>Sign In Now
                                        </button>
                                    </div>
                                </div>
                                
                                <div class="auth-footer">
                                    <p class="text-center mb-0">
                                        Having trouble?{' '}
                                        <a href="#" onclick="showForgotPassword()" class="auth-link">
                                            Contact support
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    validatePassword(password) {
        // Password must contain at least:
        // - 6 characters
        // - One uppercase letter
        // - One lowercase letter
        // - One number
        const minLength = 6;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        
        return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers;
    }
    
    showPasswordStrength(password) {
        const strengthIndicator = document.getElementById('passwordStrength');
        if (!strengthIndicator) return;
        
        let strength = 0;
        let strengthText = '';
        let strengthClass = '';
        
        if (password.length >= 6) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        switch (strength) {
            case 0:
            case 1:
                strengthText = 'Very Weak';
                strengthClass = 'very-weak';
                break;
            case 2:
                strengthText = 'Weak';
                strengthClass = 'weak';
                break;
            case 3:
                strengthText = 'Fair';
                strengthClass = 'fair';
                break;
            case 4:
                strengthText = 'Good';
                strengthClass = 'good';
                break;
            case 5:
                strengthText = 'Strong';
                strengthClass = 'strong';
                break;
        }
        
        strengthIndicator.innerHTML = `
            <div class="password-strength">
                <div class="strength-bar">
                    <div class="strength-fill ${strengthClass}" style="width: ${(strength / 5) * 100}%"></div>
                </div>
                <span class="strength-text ${strengthClass}">${strengthText}</span>
            </div>
        `;
    }
    
    showError(errorElement, message) {
        if (errorElement) {
            const errorText = errorElement.querySelector('span') || errorElement;
            errorText.textContent = message;
            errorElement.style.display = 'block';
        }
    }
    
    hideError(errorElement) {
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
    
    // Check if token is valid
    async validateToken() {
        if (!this.token) return false;
        
        try {
            const response = await fetch('/api/auth/validate-reset-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token: this.token })
            });
            
            return response.ok;
        } catch (error) {
            console.error('Error validating token:', error);
            return false;
        }
    }
    
    // Auto-validate token on page load
    async validateTokenOnLoad() {
        if (!this.token) {
            this.showInvalidTokenMessage();
            return;
        }
        
        const isValid = await this.validateToken();
        if (!isValid) {
            this.showInvalidTokenMessage();
        }
    }
}

// Initialize reset password when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.resetPassword = new ResetPassword();
    
    // Add password strength indicator
    const newPasswordInput = document.getElementById('resetPasswordNew');
    if (newPasswordInput) {
        newPasswordInput.addEventListener('input', (e) => {
            window.resetPassword.showPasswordStrength(e.target.value);
        });
    }
});

// Export to global scope
window.ResetPassword = ResetPassword;
