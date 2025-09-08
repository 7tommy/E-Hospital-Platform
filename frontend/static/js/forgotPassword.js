// Forgot Password functionality

class ForgotPassword {
    constructor() {
        this.isLoading = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        // Add event listeners for forgot password actions
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('resend-email-btn')) {
                this.handleResendEmail();
            }
            
            if (e.target.classList.contains('back-to-login-btn')) {
                showLogin();
            }
        });
    }
    
    async handleForgotPassword() {
        const email = document.getElementById('forgotPasswordEmail').value;
        const forgotPasswordButton = document.getElementById('forgotPasswordButton');
        const forgotPasswordError = document.getElementById('forgotPasswordError');
        
        if (!email) {
            this.showError(forgotPasswordError, 'Please enter your email address');
            return;
        }
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showError(forgotPasswordError, 'Please enter a valid email address');
            return;
        }
        
        this.isLoading = true;
        showButtonLoader(forgotPasswordButton, 'Sending...');
        this.hideError(forgotPasswordError);
        
        try {
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                this.showSuccessMessage(email);
            } else {
                this.showError(forgotPasswordError, data.detail || 'Failed to send reset link');
            }
        } catch (error) {
            console.error('Forgot password error:', error);
            this.showError(forgotPasswordError, 'Network error. Please try again.');
        } finally {
            this.isLoading = false;
            hideButtonLoader(forgotPasswordButton);
        }
    }
    
    showSuccessMessage(email) {
        const content = document.getElementById('forgotPasswordPage');
        if (!content) return;
        
        content.innerHTML = `
            <div class="auth-page">
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-md-6 col-lg-5">
                            <div class="auth-card">
                                <div class="auth-header text-center">
                                    <div class="success-icon mb-3">
                                        <i class="fas fa-envelope-open"></i>
                                    </div>
                                    <h2>Check Your Email</h2>
                                    <p>We've sent a password reset link to:</p>
                                    <p class="email-display">${email}</p>
                                </div>
                                
                                <div class="auth-body">
                                    <div class="alert alert-info">
                                        <i class="fas fa-info-circle me-2"></i>
                                        <strong>Instructions:</strong>
                                        <ul class="mt-2 mb-0">
                                            <li>Check your email inbox (and spam folder)</li>
                                            <li>Click the reset link in the email</li>
                                            <li>Create a new password</li>
                                            <li>Sign in with your new password</li>
                                        </ul>
                                    </div>
                                    
                                    <div class="text-center">
                                        <p class="text-muted mb-3">
                                            Didn't receive the email? Check your spam folder or try again.
                                        </p>
                                        
                                        <button class="btn btn-outline-primary me-2 resend-email-btn" data-email="${email}">
                                            <i class="fas fa-redo me-1"></i>Resend Email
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
    
    async handleResendEmail() {
        const email = document.querySelector('.resend-email-btn').dataset.email;
        const resendButton = document.querySelector('.resend-email-btn');
        
        if (!email) {
            showError('Email not found');
            return;
        }
        
        this.isLoading = true;
        showButtonLoader(resendButton, 'Sending...');
        
        try {
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showSuccess('Reset email sent again!');
            } else {
                showError(data.detail || 'Failed to send reset link');
            }
        } catch (error) {
            console.error('Resend email error:', error);
            showError('Network error. Please try again.');
        } finally {
            this.isLoading = false;
            hideButtonLoader(resendButton);
        }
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
    
    // Validate email format
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Check if email exists (optional - for better UX)
    async checkEmailExists(email) {
        try {
            const response = await fetch('/api/auth/check-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });
            
            return response.ok;
        } catch (error) {
            console.error('Error checking email:', error);
            return true; // Assume email exists to avoid revealing user data
        }
    }
}

// Initialize forgot password when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.forgotPassword = new ForgotPassword();
});

// Export to global scope
window.ForgotPassword = ForgotPassword;
