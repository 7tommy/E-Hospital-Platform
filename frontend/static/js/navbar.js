// Navbar functionality

class Navbar {
  constructor() {
    this.navbar = document.querySelector(".navbar");
    this.navbarToggler = document.querySelector(".navbar-toggler");
    this.navbarCollapse = document.querySelector(".navbar-collapse");
    this.loginNav = document.getElementById("loginNav");
    this.registerNav = document.getElementById("registerNav");
    this.logoutNav = document.getElementById("logoutNav");

    // User-specific navigation elements
    this.bookAppointmentNav = document.getElementById("bookAppointmentNav");
    this.dashboardNav = document.getElementById("dashboardNav");
    this.myAppointmentsNav = document.getElementById("myAppointmentsNav");
    this.profileNav = document.getElementById("profileNav");

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateNavbarState();
  }

  bindEvents() {
    // Navbar toggler for mobile
    if (this.navbarToggler) {
      this.navbarToggler.addEventListener("click", () => {
        this.toggleMobileMenu();
      });
    }

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !this.navbar.contains(e.target) &&
        this.navbarCollapse.classList.contains("show")
      ) {
        this.closeMobileMenu();
      }
    });

    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        this.closeMobileMenu();
      });
    });

    // Navbar scroll effect
    window.addEventListener("scroll", () => {
      this.handleScroll();
    });

    // Handle window resize
    window.addEventListener("resize", () => {
      this.handleResize();
    });
  }

  toggleMobileMenu() {
    if (this.navbarCollapse) {
      this.navbarCollapse.classList.toggle("show");
      this.navbarToggler.classList.toggle("collapsed");
    }
  }

  closeMobileMenu() {
    if (this.navbarCollapse) {
      this.navbarCollapse.classList.remove("show");
      this.navbarToggler.classList.add("collapsed");
    }
  }

  handleScroll() {
    if (window.scrollY > 50) {
      this.navbar.classList.add("scrolled");
    } else {
      this.navbar.classList.remove("scrolled");
    }
  }

  handleResize() {
    if (window.innerWidth > 991) {
      this.closeMobileMenu();
    }
  }

  updateNavbarState() {
    const currentUser = window.currentUser;
    const authToken = window.authToken;

    if (currentUser && authToken) {
      this.showAuthenticatedNav();
      this.hideUnauthenticatedNav();
      this.updateRoleBasedNav(currentUser.role);
    } else {
      this.hideAuthenticatedNav();
      this.showUnauthenticatedNav();
    }
  }

  showAuthenticatedNav() {
    if (this.logoutNav) {
      this.logoutNav.style.display = "block";
    }
    // Show user-specific navigation
    if (this.bookAppointmentNav)
      this.bookAppointmentNav.style.display = "block";
    if (this.dashboardNav) this.dashboardNav.style.display = "block";
    if (this.myAppointmentsNav) this.myAppointmentsNav.style.display = "block";
    if (this.profileNav) this.profileNav.style.display = "block";
  }

  hideAuthenticatedNav() {
    if (this.logoutNav) {
      this.logoutNav.style.display = "none";
    }
    // Hide user-specific navigation
    if (this.bookAppointmentNav) this.bookAppointmentNav.style.display = "none";
    if (this.dashboardNav) this.dashboardNav.style.display = "none";
    if (this.myAppointmentsNav) this.myAppointmentsNav.style.display = "none";
    if (this.profileNav) this.profileNav.style.display = "none";
  }

  showUnauthenticatedNav() {
    if (this.loginNav) {
      this.loginNav.style.display = "block";
    }
    if (this.registerNav) {
      this.registerNav.style.display = "block";
    }
  }

  hideUnauthenticatedNav() {
    if (this.loginNav) {
      this.loginNav.style.display = "none";
    }
    if (this.registerNav) {
      this.registerNav.style.display = "none";
    }
  }

  updateRoleBasedNav(role) {
    // All authenticated users see the same navigation
    // Role-specific logic can be added here if needed
    console.log("User role:", role);
  }

  // Update user info in navbar
  updateUserInfo(user) {
    // You can add user-specific navbar elements here
    // For example, showing user name, avatar, etc.
    console.log("User info updated in navbar:", user);
  }

  // Add notification badge
  addNotificationBadge(element, count) {
    if (!element) return;

    let badge = element.querySelector(".notification-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "notification-badge";
      element.appendChild(badge);
    }

    badge.textContent = count;
    badge.style.display = count > 0 ? "block" : "none";
  }

  // Remove notification badge
  removeNotificationBadge(element) {
    if (!element) return;

    const badge = element.querySelector(".notification-badge");
    if (badge) {
      badge.remove();
    }
  }

  // Highlight current page
  highlightCurrentPage(pageId) {
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    navLinks.forEach((link) => {
      link.classList.remove("active");
    });

    const currentLink = document.querySelector(`[onclick*="${pageId}"]`);
    if (currentLink) {
      currentLink.classList.add("active");
    }
  }

  // Show loading state
  showLoading() {
    if (this.navbar) {
      this.navbar.classList.add("loading");
    }
  }

  // Hide loading state
  hideLoading() {
    if (this.navbar) {
      this.navbar.classList.remove("loading");
    }
  }

  // Add dropdown functionality
  initDropdowns() {
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
    dropdownToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        const dropdown = toggle.nextElementSibling;
        if (dropdown && dropdown.classList.contains("dropdown-menu")) {
          dropdown.classList.toggle("show");
        }
      });
    });

    // Close dropdowns when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".dropdown")) {
        const dropdowns = document.querySelectorAll(".dropdown-menu.show");
        dropdowns.forEach((dropdown) => {
          dropdown.classList.remove("show");
        });
      }
    });
  }
}

// Initialize navbar when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.navbar = new Navbar();
});

// Export to global scope
window.Navbar = Navbar;
