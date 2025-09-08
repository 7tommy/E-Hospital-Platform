// E-Hospital Static Frontend Application
// Main application logic and state management

// Global state
let currentUser = null;
let authToken = localStorage.getItem("authToken");
let isLoading = false;

// Initialize global variables from localStorage if available
if (authToken) {
  const storedUser = localStorage.getItem("currentUser");
  if (storedUser) {
    try {
      currentUser = JSON.parse(storedUser);
    } catch (e) {
      console.error("Error parsing stored user:", e);
    }
  }
}

// API configuration
const API_BASE_URL = "/api";

// Initialize application
document.addEventListener("DOMContentLoaded", function () {
  console.log("E-Hospital application initializing...");

  // Check authentication status - handled by auth.js
  // checkAuthStatus();

  // Update UI if user is already logged in
  if (currentUser && authToken) {
    updateUIForAuthenticatedUser();
  } else {
    updateUIForUnauthenticatedUser();
  }

  // Initialize particles
  initParticles();

  // Set up event listeners
  setupEventListeners();

  // Show home page by default
  showHome();
});

// Authentication functions
async function checkAuthStatus() {
  if (authToken) {
    try {
      const response = await fetch("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (response.ok) {
        const userData = await response.json();
        currentUser = userData;
        updateUIForAuthenticatedUser();
      } else {
        logout();
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      logout();
    }
  } else {
    updateUIForUnauthenticatedUser();
  }
}

// Login function moved to auth.js

async function register(userData) {
  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (response.ok) {
      return { success: true };
    } else {
      const errorData = await response.json();
      return {
        success: false,
        error: errorData.detail || "Registration failed",
      };
    }
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, error: "An unexpected error occurred" };
  }
}

function logout() {
  currentUser = null;
  authToken = null;
  localStorage.removeItem("authToken");
  localStorage.removeItem("userData");
  updateUIForUnauthenticatedUser();
  showHome();
}

// UI Update functions
function updateUIForAuthenticatedUser() {
  // Hide login/register buttons
  document.getElementById("loginNav").style.display = "none";
  document.getElementById("registerNav").style.display = "none";

  // Show logout button
  document.getElementById("logoutNav").style.display = "block";

  // Show authenticated navigation - removed reference to authenticatedNav

  // Show user-specific navigation
  document.getElementById("bookAppointmentNav").style.display = "block";
  document.getElementById("dashboardNav").style.display = "block";
  document.getElementById("myAppointmentsNav").style.display = "block";
  document.getElementById("profileNav").style.display = "block";

  // Update CTA button
  const ctaButton = document.getElementById("ctaButton");
  if (ctaButton) {
    if (currentUser.role === "admin") {
      ctaButton.innerHTML =
        '<i class="fas fa-tachometer-alt me-2"></i>Go to Admin Dashboard';
      ctaButton.onclick = () => showAdminDashboard();
    } else if (currentUser.role === "doctor") {
      ctaButton.innerHTML =
        '<i class="fas fa-tachometer-alt me-2"></i>Go to Doctor Dashboard';
      ctaButton.onclick = () => showDoctorDashboard();
    } else {
      ctaButton.innerHTML =
        '<i class="fas fa-tachometer-alt me-2"></i>Go to Dashboard';
      ctaButton.onclick = () => showDashboard();
    }
  }
}

function updateUIForUnauthenticatedUser() {
  // Show login/register buttons
  document.getElementById("loginNav").style.display = "block";
  document.getElementById("registerNav").style.display = "block";

  // Hide logout button
  document.getElementById("logoutNav").style.display = "none";

  // Hide authenticated navigation - removed reference to authenticatedNav

  // Hide user-specific navigation
  document.getElementById("bookAppointmentNav").style.display = "none";
  document.getElementById("dashboardNav").style.display = "none";
  document.getElementById("myAppointmentsNav").style.display = "none";
  document.getElementById("profileNav").style.display = "none";

  // Reset CTA button
  const ctaButton = document.getElementById("ctaButton");
  if (ctaButton) {
    ctaButton.innerHTML = '<i class="fas fa-user-plus me-2"></i>Create Account';
    ctaButton.onclick = () => showRegister();
  }
}

// Page navigation functions
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll(".page-section");
  pages.forEach((page) => {
    page.style.display = "none";
  });

  // Show the requested page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.style.display = "block";
  }
}

function showHome() {
  showPage("homePage");
}

function showLogin() {
  showPage("loginPage");
}

function showRegister() {
  showPage("registerPage");
}

function showForgotPassword() {
  showPage("forgotPasswordPage");
}

function showResetPassword() {
  showPage("resetPasswordPage");
}

function showDashboard() {
  if (!currentUser) {
    showLogin();
    return;
  }

  if (currentUser.role === "admin") {
    showAdminDashboard();
    return;
  }

  if (currentUser.role === "doctor") {
    showDoctorDashboard();
    return;
  }

  showPage("dashboardPage");
  loadDashboardData();
}

function showDoctors() {
  showPage("doctorsPage");
  loadDoctors();
}

function showAppointments() {
  if (!currentUser) {
    showLogin();
    return;
  }
  showPage("appointmentsPage");
  loadAppointmentsData();
}

function showMyAppointments() {
  if (!currentUser) {
    showLogin();
    return;
  }
  showPage("myAppointmentsPage");
  loadMyAppointments();
}

function showProfile() {
  if (!currentUser) {
    showLogin();
    return;
  }
  showPage("profilePage");
  loadProfileData();
}

function showAdminDashboard() {
  if (!currentUser || currentUser.role !== "admin") {
    showLogin();
    return;
  }
  showPage("adminDashboardPage");
  loadAdminDashboardData();
}

function showAdminRegisterDoctor() {
  if (!currentUser || currentUser.role !== "admin") {
    showLogin();
    return;
  }
  showPage("adminRegisterDoctorPage");
  loadAdminRegisterDoctorForm();
}

function showDoctorDashboard() {
  if (!currentUser || currentUser.role !== "doctor") {
    showLogin();
    return;
  }
  showPage("doctorDashboardPage");
  loadDoctorDashboardData();
}

function showDoctorProfile() {
  if (!currentUser || currentUser.role !== "doctor") {
    showLogin();
    return;
  }
  showPage("doctorProfilePage");
  loadDoctorProfileData();
}

function showDoctorAppointments() {
  if (!currentUser || currentUser.role !== "doctor") {
    showLogin();
    return;
  }
  showPage("doctorAppointmentsPage");
  loadDoctorAppointmentsData();
}

// Event handlers
function handleLogout() {
  if (confirm("Are you sure you want to logout?")) {
    logout();
  }
}

// Setup event listeners
function setupEventListeners() {
  // Login form - handled by auth.js

  // Register form
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", handleRegisterSubmit);
  }

  // Forgot password form
  const forgotPasswordForm = document.getElementById("forgotPasswordForm");
  if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", handleForgotPasswordSubmit);
  }

  // Reset password form
  const resetPasswordForm = document.getElementById("resetPasswordForm");
  if (resetPasswordForm) {
    resetPasswordForm.addEventListener("submit", handleResetPasswordSubmit);
  }

  // Chat input
  const chatInput = document.getElementById("chatInput");
  if (chatInput) {
    chatInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }
}

// Form handlers
// handleLoginSubmit moved to auth.js

async function handleRegisterSubmit(e) {
  e.preventDefault();

  const fullName = document.getElementById("registerFullName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;
  const role = document.getElementById("registerRole").value;
  const registerButton = document.getElementById("registerButton");
  const registerError = document.getElementById("registerError");
  const registerErrorText = document.getElementById("registerErrorText");

  // Basic validation
  if (!fullName || !email || !password || !role) {
    showError(registerError, registerErrorText, "Please fill in all fields");
    return;
  }

  // Show loading state
  registerButton.innerHTML =
    '<div class="loading-spinner"></div> Creating Account...';
  registerButton.disabled = true;
  hideError(registerError);

  try {
    const result = await register({
      full_name: fullName,
      email: email,
      password: password,
      role: role,
    });

    if (result.success) {
      alert("Account created successfully! Please login.");
      showLogin();
    } else {
      showError(registerError, registerErrorText, result.error);
    }
  } catch (error) {
    showError(registerError, registerErrorText, "An unexpected error occurred");
  } finally {
    registerButton.innerHTML =
      '<i class="fas fa-user-plus me-2"></i>Create Account';
    registerButton.disabled = false;
  }
}

async function handleForgotPasswordSubmit(e) {
  e.preventDefault();

  const email = document.getElementById("forgotPasswordEmail").value;
  const forgotPasswordButton = document.getElementById("forgotPasswordButton");
  const forgotPasswordError = document.getElementById("forgotPasswordError");
  const forgotPasswordErrorText = document.getElementById(
    "forgotPasswordErrorText"
  );

  if (!email) {
    showError(
      forgotPasswordError,
      forgotPasswordErrorText,
      "Please enter your email"
    );
    return;
  }

  forgotPasswordButton.innerHTML =
    '<div class="loading-spinner"></div> Sending...';
  forgotPasswordButton.disabled = true;
  hideError(forgotPasswordError);

  try {
    const response = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email }),
    });

    if (response.ok) {
      alert("Password reset link sent to your email!");
      showLogin();
    } else {
      const errorData = await response.json();
      showError(
        forgotPasswordError,
        forgotPasswordErrorText,
        errorData.detail || "Failed to send reset link"
      );
    }
  } catch (error) {
    showError(
      forgotPasswordError,
      forgotPasswordErrorText,
      "An unexpected error occurred"
    );
  } finally {
    forgotPasswordButton.innerHTML =
      '<i class="fas fa-paper-plane me-2"></i>Send Reset Link';
    forgotPasswordButton.disabled = false;
  }
}

async function handleResetPasswordSubmit(e) {
  e.preventDefault();

  const newPassword = document.getElementById("resetPasswordNew").value;
  const confirmPassword = document.getElementById("resetPasswordConfirm").value;
  const resetPasswordButton = document.getElementById("resetPasswordButton");
  const resetPasswordError = document.getElementById("resetPasswordError");
  const resetPasswordErrorText = document.getElementById(
    "resetPasswordErrorText"
  );

  if (!newPassword || !confirmPassword) {
    showError(
      resetPasswordError,
      resetPasswordErrorText,
      "Please fill in all fields"
    );
    return;
  }

  if (newPassword !== confirmPassword) {
    showError(
      resetPasswordError,
      resetPasswordErrorText,
      "Passwords do not match"
    );
    return;
  }

  resetPasswordButton.innerHTML =
    '<div class="loading-spinner"></div> Resetting...';
  resetPasswordButton.disabled = true;
  hideError(resetPasswordError);

  try {
    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        new_password: newPassword,
        confirm_password: confirmPassword,
      }),
    });

    if (response.ok) {
      alert(
        "Password reset successfully! Please login with your new password."
      );
      showLogin();
    } else {
      const errorData = await response.json();
      showError(
        resetPasswordError,
        resetPasswordErrorText,
        errorData.detail || "Failed to reset password"
      );
    }
  } catch (error) {
    showError(
      resetPasswordError,
      resetPasswordErrorText,
      "An unexpected error occurred"
    );
  } finally {
    resetPasswordButton.innerHTML =
      '<i class="fas fa-key me-2"></i>Reset Password';
    resetPasswordButton.disabled = false;
  }
}

// Utility functions
function showError(errorElement, errorTextElement, message) {
  if (errorElement && errorTextElement) {
    errorTextElement.textContent = message;
    errorElement.style.display = "block";
  }
}

function hideError(errorElement) {
  if (errorElement) {
    errorElement.style.display = "none";
  }
}

// Chat functionality
async function sendChatMessage() {
  const chatInput = document.getElementById("chatInput");
  const sendButton = document.getElementById("sendButton");
  const chatMessages = document.getElementById("chatMessages");

  const message = chatInput.value.trim();
  if (!message) return;

  // Disable input and button
  chatInput.disabled = true;
  sendButton.disabled = true;

  // Add user message
  addChatMessage(message, "user");
  chatInput.value = "";

  // Add typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "message ai-message";
  typingIndicator.innerHTML = `
        <div class="message-content">
            <div class="avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="text">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    `;
  chatMessages.appendChild(typingIndicator);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: message }),
    });

    // Remove typing indicator
    chatMessages.removeChild(typingIndicator);

    if (response.ok) {
      const data = await response.json();
      addChatMessage(data.response, "ai");
    } else {
      addChatMessage("Sorry, I encountered an error. Please try again.", "ai");
    }
  } catch (error) {
    // Remove typing indicator
    chatMessages.removeChild(typingIndicator);
    addChatMessage("Sorry, I encountered an error. Please try again.", "ai");
  } finally {
    // Re-enable input and button
    chatInput.disabled = false;
    sendButton.disabled = false;
    chatInput.focus();
  }
}

function addChatMessage(text, sender) {
  const chatMessages = document.getElementById("chatMessages");
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}-message`;

  if (sender === "ai") {
    messageDiv.innerHTML = `
            <div class="message-content">
                <div class="avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="text">${text}</div>
            </div>
        `;
  } else {
    messageDiv.innerHTML = `
            <div class="message-content">
                <div class="text">${text}</div>
            </div>
        `;
  }

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Particles initialization
function initParticles() {
  const particlesContainer = document.getElementById("particles");
  if (!particlesContainer) return;

  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particle.style.animationDuration = Math.random() * 3 + 3 + "s";
    particlesContainer.appendChild(particle);
  }
}

// Export functions to global scope for onclick handlers
window.showHome = showHome;
window.showLogin = showLogin;
window.showRegister = showRegister;
window.showForgotPassword = showForgotPassword;
window.showResetPassword = showResetPassword;
window.showDashboard = showDashboard;
window.showDoctors = showDoctors;
window.showAppointments = showAppointments;
window.showMyAppointments = showMyAppointments;
window.showProfile = showProfile;
window.showAdminDashboard = showAdminDashboard;
window.showAdminRegisterDoctor = showAdminRegisterDoctor;
window.showDoctorDashboard = showDoctorDashboard;
window.showDoctorProfile = showDoctorProfile;
window.showDoctorAppointments = showDoctorAppointments;
window.handleLogout = handleLogout;
window.sendChatMessage = sendChatMessage;
