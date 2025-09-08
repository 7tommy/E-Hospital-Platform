// Authentication functionality

class Auth {
  constructor() {
    this.currentUser = null;
    this.authToken = null;
    this.isLoading = false;

    this.init();
  }

  init() {
    this.checkAuthStatus();
    this.bindEvents();
  }

  bindEvents() {
    // Login form
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleLogin();
      });
    }

    // Register form
    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleRegister();
      });
    }

    // Forgot password form
    const forgotPasswordForm = document.getElementById("forgotPasswordForm");
    if (forgotPasswordForm) {
      forgotPasswordForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleForgotPassword();
      });
    }

    // Reset password form
    const resetPasswordForm = document.getElementById("resetPasswordForm");
    if (resetPasswordForm) {
      resetPasswordForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleResetPassword();
      });
    }
  }

  async checkAuthStatus() {
    const token = localStorage.getItem("authToken");
    if (!token) {
      this.updateUIForUnauthenticatedUser();
      return;
    }

    try {
      const response = await fetch("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const user = await response.json();
        // Update global variables
        window.currentUser = user;
        window.authToken = token;
        this.currentUser = user;
        this.authToken = token;
        this.updateUIForAuthenticatedUser();
      } else {
        this.logout();
      }
    } catch (error) {
      console.error("Error checking auth status:", error);
      this.logout();
    }
  }

  async handleLogin() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const loginButton = document.getElementById("loginButton");
    const loginError = document.getElementById("loginError");

    if (!email || !password) {
      this.showError(loginError, "Please fill in all fields");
      return;
    }

    this.isLoading = true;
    showButtonLoader(loginButton, "Signing In...");
    hideError(loginError);

    try {
      // Create form data for OAuth2PasswordRequestForm
      const formData = new URLSearchParams();
      formData.append("username", email); // OAuth2 uses 'username' field for email
      formData.append("password", password);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        this.authToken = data.access_token;

        // Create user object from login response
        this.currentUser = {
          id: data.user_id,
          email: data.email,
          role: data.role,
          full_name: data.email.split("@")[0], // Use email prefix as fallback for full_name
        };

        // Update global variables
        window.currentUser = this.currentUser;
        window.authToken = this.authToken;

        localStorage.setItem("authToken", this.authToken);
        localStorage.setItem("currentUser", JSON.stringify(this.currentUser));

        this.updateUIForAuthenticatedUser();

        try {
          this.redirectBasedOnRole(this.currentUser.role);
          showSuccess("Login successful!");
        } catch (redirectError) {
          console.error("Redirect error:", redirectError);
          showSuccess("Login successful! Please navigate manually.");
        }
      } else {
        this.showError(loginError, data.detail || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      console.error("Error details:", error.message, error.stack);

      // Provide more specific error messages
      let errorMessage = "Network error. Please try again.";
      if (error.message.includes("fetch")) {
        errorMessage =
          "Unable to connect to server. Please check your connection.";
      } else if (error.message.includes("JSON")) {
        errorMessage = "Server response error. Please try again.";
      }

      this.showError(loginError, errorMessage);
    } finally {
      this.isLoading = false;
      hideButtonLoader(loginButton);
    }
  }

  async handleRegister() {
    const fullName = document.getElementById("registerFullName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const role = document.getElementById("registerRole").value;
    const registerButton = document.getElementById("registerButton");
    const registerError = document.getElementById("registerError");

    if (!fullName || !email || !password || !role) {
      this.showError(registerError, "Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      this.showError(
        registerError,
        "Password must be at least 6 characters long"
      );
      return;
    }

    this.isLoading = true;
    showButtonLoader(registerButton, "Creating Account...");
    hideError(registerError);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Registration successful, redirect to login
        showSuccess(
          "Account created successfully! Please login with your credentials."
        );
        showLogin();
      } else {
        this.showError(registerError, data.detail || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      this.showError(registerError, "Network error. Please try again.");
    } finally {
      this.isLoading = false;
      hideButtonLoader(registerButton);
    }
  }

  async handleForgotPassword() {
    const forgotPasswordError = document.getElementById("forgotPasswordError");

    // Forgot password functionality not implemented yet
    this.showError(
      forgotPasswordError,
      "Password reset functionality is not available yet. Please contact support."
    );
  }

  async handleResetPassword() {
    const resetPasswordError = document.getElementById("resetPasswordError");

    // Reset password functionality not implemented yet
    this.showError(
      resetPasswordError,
      "Password reset functionality is not available yet. Please contact support."
    );
  }

  logout() {
    this.currentUser = null;
    this.authToken = null;
    this.isLoading = false;

    // Clear global variables
    window.currentUser = null;
    window.authToken = null;

    localStorage.removeItem("authToken");
    localStorage.removeItem("currentUser");

    this.updateUIForUnauthenticatedUser();
    showHome();

    showSuccess("Logged out successfully!");
  }

  redirectBasedOnRole(role) {
    try {
      switch (role) {
        case "admin":
          if (typeof showAdminDashboard === "function") {
            showAdminDashboard();
          } else {
            console.error("showAdminDashboard function not found");
            showHome();
          }
          break;
        case "doctor":
          if (typeof showDoctorDashboard === "function") {
            showDoctorDashboard();
          } else {
            console.error("showDoctorDashboard function not found");
            showHome();
          }
          break;
        case "patient":
          if (typeof showDashboard === "function") {
            showDashboard();
          } else {
            console.error("showDashboard function not found");
            showHome();
          }
          break;
        default:
          if (typeof showHome === "function") {
            showHome();
          } else {
            console.error("showHome function not found");
          }
      }
    } catch (error) {
      console.error("Error in redirectBasedOnRole:", error);
      // Fallback to home page
      if (typeof showHome === "function") {
        showHome();
      }
    }
  }

  updateUIForAuthenticatedUser() {
    try {
      if (window.updateUIForAuthenticatedUser) {
        window.updateUIForAuthenticatedUser();
      } else {
        console.warn(
          "updateUIForAuthenticatedUser function not found on window object"
        );
      }
    } catch (error) {
      console.error("Error in updateUIForAuthenticatedUser:", error);
    }
  }

  updateUIForUnauthenticatedUser() {
    if (window.updateUIForUnauthenticatedUser) {
      window.updateUIForUnauthenticatedUser();
    }
  }

  showError(errorElement, message) {
    if (errorElement) {
      const errorText = errorElement.querySelector("span") || errorElement;
      errorText.textContent = message;
      errorElement.style.display = "block";
    }
  }

  hideError(errorElement) {
    if (errorElement) {
      errorElement.style.display = "none";
    }
  }

  // Get current user
  getCurrentUser() {
    return this.currentUser;
  }

  // Get auth token
  getAuthToken() {
    return this.authToken;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!(this.currentUser && this.authToken);
  }

  // Check if user has specific role
  hasRole(role) {
    return this.currentUser && this.currentUser.role === role;
  }

  // Check if user is admin
  isAdmin() {
    return this.hasRole("admin");
  }

  // Check if user is doctor
  isDoctor() {
    return this.hasRole("doctor");
  }

  // Check if user is patient
  isPatient() {
    return this.hasRole("patient");
  }
}

// Initialize auth when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.auth = new Auth();
});

// Export to global scope
window.Auth = Auth;

// Helper functions
function showSuccess(message) {
  // Create success notification
  const notification = document.createElement("div");
  notification.className = "alert alert-success notification";
  notification.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        ${message}
    `;

  document.body.appendChild(notification);

  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}

function hideError(errorElement) {
  if (errorElement) {
    errorElement.style.display = "none";
  }
}
