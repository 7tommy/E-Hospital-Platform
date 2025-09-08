// Doctors page functionality

async function loadDoctors() {
  const doctorsContent = document.getElementById("doctorsContent");
  if (!doctorsContent) return;

  // Show loading state with skeleton
  doctorsContent.innerHTML = `
        <div class="col-12">
            <div class="row">
                ${Array.from(
                  { length: 6 },
                  (_, i) => `
                    <div class="col-lg-4 col-md-6 mb-4">
                        <div class="doctor-card">
                            <div class="doctor-image-section">
                                <div class="loading-skeleton" style="height: 200px; border-radius: 10px;"></div>
                            </div>
                            <div class="doctor-info-section">
                                <div class="loading-skeleton" style="height: 24px; width: 70%; margin-bottom: 10px;"></div>
                                <div class="loading-skeleton" style="height: 20px; width: 50%; margin-bottom: 10px;"></div>
                                <div class="loading-skeleton" style="height: 16px; width: 80%; margin-bottom: 10px;"></div>
                                <div class="loading-skeleton" style="height: 16px; width: 60%;"></div>
                            </div>
                        </div>
                    </div>
                `
                ).join("")}
            </div>
        </div>
    `;

  try {
    const doctors = await fetchDoctors();
    renderDoctors(doctorsContent, doctors);
  } catch (error) {
    console.error("Error loading doctors:", error);
    doctorsContent.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Failed to load doctors. Please try again.
                </div>
            </div>
        `;
  }
}

async function fetchDoctors() {
  try {
    const response = await fetch("/api/doctors/", {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      const doctors = await response.json();
      console.log("Fetched doctors from API:", doctors);
      return doctors;
    }

    // If API fails, return sample data
    console.warn("API failed, using sample data");
    return getSampleDoctors();
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return getSampleDoctors();
  }
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  let starsHTML = "";

  // Full stars
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '<i class="fas fa-star filled"></i>';
  }

  // Half star
  if (hasHalfStar) {
    starsHTML += '<i class="fas fa-star-half-alt filled"></i>';
  }

  // Empty stars
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '<i class="fas fa-star"></i>';
  }

  return starsHTML;
}

function getSampleDoctors() {
  console.log("Getting sample doctors data...");
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      description:
        "Specialized in interventional cardiology and heart disease prevention.",
      experience: 15,
      rating: 4.8,
      reviews: 127,
      phone_number: "+1 (555) 123-4567",
      email: "dr.sarah.johnson@ehospital.com",
      availability: "Mon-Fri, 9AM-5PM",
      location: "Main Hospital, Floor 3",
      image: "/images/Dr_Sarah.JPG",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurology",
      description: "Expert in stroke treatment and neurological disorders.",
      experience: 12,
      rating: 4.9,
      reviews: 89,
      phone_number: "+1 (555) 234-5678",
      email: "dr.michael.chen@ehospital.com",
      availability: "Mon-Thu, 8AM-4PM",
      location: "Neurology Wing, Floor 2",
      image: "/images/Dr chen.png",
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrics",
      description:
        "Dedicated to providing compassionate care for children of all ages.",
      experience: 8,
      rating: 4.7,
      reviews: 156,
      phone_number: "+1 (555) 345-6789",
      email: "dr.emily.rodriguez@ehospital.com",
      availability: "Mon-Sat, 10AM-6PM",
      location: "Children's Wing, Floor 1",
      image: "/images/Dr EMily.png",
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Orthopedics",
      description:
        "Specialized in sports medicine and joint replacement surgery.",
      experience: 20,
      rating: 4.6,
      reviews: 203,
      phone_number: "+1 (555) 456-7890",
      email: "dr.james.wilson@ehospital.com",
      availability: "Tue-Fri, 7AM-3PM",
      location: "Orthopedics Center, Floor 4",
      image: "/images/Dr Wilson.png",
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Dermatology",
      description: "Expert in skin cancer detection and cosmetic dermatology.",
      experience: 10,
      rating: 4.9,
      reviews: 94,
      phone_number: "+1 (555) 567-8901",
      email: "dr.lisa.thompson@ehospital.com",
      availability: "Mon-Wed, Fri, 9AM-5PM",
      location: "Dermatology Clinic, Floor 1",
      image: "/images/Dr Lisa.jpeg",
    },
    {
      id: 6,
      name: "Dr. Robert Kim",
      specialty: "Oncology",
      description: "Leading specialist in cancer treatment and research.",
      experience: 18,
      rating: 4.8,
      reviews: 167,
      phone_number: "+1 (555) 678-9012",
      email: "dr.robert.kim@ehospital.com",
      availability: "Mon-Fri, 8AM-6PM",
      location: "Cancer Center, Floor 5",
      image: "/images/Dr_Sarah.JPG",
    },
    {
      id: 7,
      name: "Dr. Amanda Foster",
      specialty: "Psychiatry",
      description: "Specialized in anxiety, depression, and trauma therapy.",
      experience: 11,
      rating: 4.7,
      reviews: 78,
      phone_number: "+1 (555) 789-0123",
      email: "dr.amanda.foster@ehospital.com",
      availability: "Mon-Thu, 10AM-7PM",
      location: "Mental Health Center, Floor 2",
      image: "/images/Dr_Amanda.png",
    },
    {
      id: 8,
      name: "Dr. David Martinez",
      specialty: "Emergency Medicine",
      description: "Experienced emergency physician providing critical care.",
      experience: 14,
      rating: 4.5,
      reviews: 234,
      phone_number: "+1 (555) 890-1234",
      email: "dr.david.martinez@ehospital.com",
      availability: "24/7 Emergency",
      location: "Emergency Department, Ground Floor",
      image: "/images/MArtinez.png",
    },
  ];
  console.log("Sample doctors data:", doctors);
  console.log("First doctor image:", doctors[0]?.image);
  return doctors;
}

function renderDoctors(container, doctors) {
  console.log("Rendering doctors:", doctors);
  console.log("Number of doctors:", doctors ? doctors.length : 0);

  if (!doctors || doctors.length === 0) {
    container.innerHTML = `
            <div class="col-12 text-center">
                <div class="alert alert-info">
                    <i class="fas fa-info-circle me-2"></i>
                    No doctors available at the moment.
                </div>
            </div>
        `;
    return;
  }

  const doctorsHTML = doctors
    .map((doctor) => {
      console.log("Rendering doctor:", doctor);
      console.log("Doctor image URL:", doctor.image);
      return `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="doctor-card" role="article" aria-labelledby="doctor-name-${
              doctor.id
            }">
                <div class="doctor-image-section">
                    <img src="${doctor.image || "/images/default-doctor.jpg"}" 
                         alt="Photo of ${doctor.name || "Doctor"}" 
                         class="doctor-image lazy-load" 
                         loading="lazy"
                         onerror="console.log('Image failed to load:', this.src); this.src='/images/default-doctor.jpg'"
                         onload="this.classList.add('loaded')">
                    <div class="specialty-tag" aria-label="Specialty: ${
                      doctor.specialty || "General"
                    }">${(doctor.specialty || "General").toUpperCase()}</div>
                </div>
                
                <div class="doctor-info-section">
                    <div class="doctor-name" id="doctor-name-${doctor.id}">${
        doctor.name || "Dr. Unknown"
      }</div>
                    <div class="doctor-specialty">${(
                      doctor.specialty || "General"
                    ).toUpperCase()}</div>
                    <div class="doctor-experience">${
                      doctor.experience || 0
                    } years of experience</div>
                    
                    <div class="doctor-rating">
                        <div class="rating-stars">
                            ${generateStars(doctor.rating || 0)}
                        </div>
                        <div class="rating-text">${doctor.rating || 0} (${
        doctor.reviews || 0
      } reviews)</div>
                    </div>
                    
                    <div class="doctor-description">
                        ${doctor.description || "No description available."}
                    </div>
                    
                    <div class="doctor-contact">
                        <div class="contact-item">
                            <i class="fas fa-clock"></i>
                            <span>${
                              doctor.availability || "Not specified"
                            }</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${doctor.location || "Not specified"}</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-phone"></i>
                            <span>${
                              doctor.phone_number || "Not specified"
                            }</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-envelope"></i>
                            <span>${doctor.email || "Not specified"}</span>
                        </div>
                    </div>
                    
                    <button class="book-appointment-btn" onclick="bookAppointmentWithDoctor(${
                      doctor.id || 0
                    })">
                        <i class="fas fa-calendar-alt"></i>
                        Book Appointment
                    </button>
                </div>
            </div>
        </div>
        `;
    })
    .join("");

  container.innerHTML = doctorsHTML;
}

function bookAppointmentWithDoctor(doctorId) {
  if (!currentUser) {
    showLogin();
    return;
  }

  // Store selected doctor ID and redirect to appointments page
  localStorage.setItem("selectedDoctorId", doctorId);
  showAppointments();
}

function viewDoctorDetails(doctorId) {
  // This would typically open a modal or navigate to a detailed view
  alert("Doctor details feature coming soon!");
}

// Filter functionality
function filterDoctors() {
  const specialtyFilter =
    document.getElementById("specialtyFilter")?.value || "";
  const searchTerm = document.getElementById("searchFilter")?.value || "";

  const doctorCards = document.querySelectorAll(".doctor-card");

  doctorCards.forEach((card) => {
    const doctorName = card
      .querySelector(".doctor-name")
      .textContent.toLowerCase();
    const doctorSpecialty = card
      .querySelector(".doctor-specialty")
      .textContent.toLowerCase();

    const matchesSearch =
      doctorName.includes(searchTerm.toLowerCase()) ||
      doctorSpecialty.includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      !specialtyFilter || doctorSpecialty === specialtyFilter.toLowerCase();

    const cardContainer = card.closest(".col-lg-4");
    if (matchesSearch && matchesSpecialty) {
      cardContainer.style.display = "block";
    } else {
      cardContainer.style.display = "none";
    }
  });
}

// Export functions to global scope
window.loadDoctors = loadDoctors;
window.bookAppointmentWithDoctor = bookAppointmentWithDoctor;
window.viewDoctorDetails = viewDoctorDetails;
window.filterDoctors = filterDoctors;
