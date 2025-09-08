// Appointments page functionality

async function loadAppointmentsData() {
  const appointmentsContent = document.getElementById("appointmentsContent");
  if (!appointmentsContent) return;

  // Show loading state
  appointmentsContent.innerHTML = `
        <div class="col-12 text-center">
            <div class="futuristic-loader large">
                <div class="spinner"></div>
            </div>
            <p class="mt-3">Loading appointment form...</p>
        </div>
    `;

  try {
    const doctors = await fetchDoctors();
    renderAppointmentForm(appointmentsContent, doctors);
  } catch (error) {
    console.error("Error loading appointments data:", error);
    appointmentsContent.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Failed to load appointment form. Please try again.
                </div>
            </div>
        `;
  }
}

async function fetchDoctors() {
  try {
    const response = await fetch("/api/doctors/");

    if (response.ok) {
      return await response.json();
    }

    // If API fails, return sample data
    console.warn("API failed, using sample data");
    return getSampleDoctors();
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return getSampleDoctors();
  }
}

function getSampleDoctors() {
  return [
    { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiology" },
    { id: 2, name: "Dr. Michael Chen", specialty: "Neurology" },
    { id: 3, name: "Dr. Emily Rodriguez", specialty: "Pediatrics" },
    { id: 4, name: "Dr. James Wilson", specialty: "Orthopedics" },
    { id: 5, name: "Dr. Lisa Thompson", specialty: "Dermatology" },
    { id: 6, name: "Dr. Robert Kim", specialty: "Psychiatry" },
  ];
}

function renderAppointmentForm(container, doctors) {
  const selectedDoctorId = localStorage.getItem("selectedDoctorId");

  container.innerHTML = `
        <div class="col-12">
            <div class="appointment-form">
                <form id="appointmentForm">
                    <!-- Patient Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-user"></i>
                            Patient Information
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="patientName" class="form-label">
                                    <i class="fas fa-user"></i>Full Name
                                </label>
                                <input type="text" class="form-control" id="patientName" name="patient_name" 
                                       value="${
                                         currentUser?.full_name || ""
                                       }" required>
                            </div>
                            <div class="form-group">
                                <label for="patientEmail" class="form-label">
                                    <i class="fas fa-envelope"></i>Email
                                </label>
                                <input type="email" class="form-control" id="patientEmail" name="patient_email" 
                                       value="${
                                         currentUser?.email || ""
                                       }" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="patientPhone" class="form-label">
                                    <i class="fas fa-phone"></i>Phone Number
                                </label>
                                <input type="tel" class="form-control" id="patientPhone" name="patient_phone" required>
                            </div>
                            <div class="form-group">
                                <label for="patientAge" class="form-label">
                                    <i class="fas fa-birthday-cake"></i>Age
                                </label>
                                <input type="number" class="form-control" id="patientAge" name="patient_age" 
                                       min="0" max="120" required>
                            </div>
                        </div>
                    </div>

                    <!-- Appointment Details Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-calendar-alt"></i>
                            Appointment Details
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="doctorSelect" class="form-label">
                                    <i class="fas fa-user-md"></i>Select Doctor
                                </label>
                                <select class="form-select" id="doctorSelect" name="doctor_id" required>
                                    <option value="">Choose a doctor...</option>
                                    ${doctors
                                      .map(
                                        (doctor) => `
                                        <option value="${doctor.id}" ${
                                          selectedDoctorId == doctor.id
                                            ? "selected"
                                            : ""
                                        }>
                                            ${doctor.name} - ${doctor.specialty}
                                        </option>
                                    `
                                      )
                                      .join("")}
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="appointmentDate" class="form-label">
                                    <i class="fas fa-calendar"></i>Preferred Date
                                </label>
                                <input type="date" class="form-control" id="appointmentDate" name="appointment_date" 
                                       min="${
                                         new Date().toISOString().split("T")[0]
                                       }" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="appointmentTime" class="form-label">
                                    <i class="fas fa-clock"></i>Preferred Time
                                </label>
                                <select class="form-select" id="appointmentTime" name="appointment_time" required>
                                    <option value="">Select time...</option>
                                    <option value="09:00">9:00 AM</option>
                                    <option value="10:00">10:00 AM</option>
                                    <option value="11:00">11:00 AM</option>
                                    <option value="12:00">12:00 PM</option>
                                    <option value="14:00">2:00 PM</option>
                                    <option value="15:00">3:00 PM</option>
                                    <option value="16:00">4:00 PM</option>
                                    <option value="17:00">5:00 PM</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="appointmentType" class="form-label">
                                    <i class="fas fa-stethoscope"></i>Appointment Type
                                </label>
                                <select class="form-select" id="appointmentType" name="appointment_type" required>
                                    <option value="">Select type...</option>
                                    <option value="consultation">Consultation</option>
                                    <option value="follow_up">Follow-up</option>
                                    <option value="emergency">Emergency</option>
                                    <option value="routine_checkup">Routine Checkup</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- Medical Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-notes-medical"></i>
                            Medical Information
                        </div>
                        <div class="form-group">
                            <label for="symptoms" class="form-label">
                                <i class="fas fa-thermometer"></i>Symptoms
                            </label>
                            <textarea class="form-control form-textarea" id="symptoms" name="symptoms" 
                                      placeholder="Please describe your symptoms..." rows="4"></textarea>
                        </div>
                        <div class="form-group">
                            <label for="medicalHistory" class="form-label">
                                <i class="fas fa-history"></i>Medical History
                            </label>
                            <textarea class="form-control form-textarea" id="medicalHistory" name="medical_history" 
                                      placeholder="Any relevant medical history, allergies, or current medications..." rows="3"></textarea>
                        </div>
                    </div>

                    <!-- Additional Information Section -->
                    <div class="form-section">
                        <div class="form-section-title">
                            <i class="fas fa-info-circle"></i>
                            Additional Information
                        </div>
                        <div class="form-group">
                            <label for="additionalNotes" class="form-label">
                                <i class="fas fa-edit"></i>Additional Notes
                            </label>
                            <textarea class="form-control form-textarea" id="additionalNotes" name="additional_notes" 
                                      placeholder="Any additional information you'd like to share..." rows="3"></textarea>
                        </div>
                    </div>

                    <!-- Submit Button -->
                    <div class="text-center">
                        <button type="submit" class="submit-btn" id="submitAppointmentBtn">
                            <i class="fas fa-calendar-plus"></i>
                            Book Appointment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

  // Clear selected doctor from localStorage
  localStorage.removeItem("selectedDoctorId");

  // Add form submit handler
  const form = document.getElementById("appointmentForm");
  if (form) {
    form.addEventListener("submit", handleAppointmentSubmit);
  }
}

async function handleAppointmentSubmit(e) {
  e.preventDefault();

  const submitBtn = document.getElementById("submitAppointmentBtn");
  const originalText = submitBtn.innerHTML;

  // Show loading state
  submitBtn.innerHTML =
    '<div class="loading-spinner"></div> Booking Appointment...';
  submitBtn.disabled = true;

  try {
    const formData = new FormData(e.target);
    const appointmentData = Object.fromEntries(formData.entries());

    // Add patient ID
    appointmentData.patient_id = currentUser.id;

    const response = await fetch("/api/appointments/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(appointmentData),
    });

    if (response.ok) {
      const result = await response.json();
      alert(
        "Appointment booked successfully! You will receive a confirmation email shortly."
      );
      showMyAppointments();
    } else {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to book appointment");
    }
  } catch (error) {
    console.error("Error booking appointment:", error);
    alert("Failed to book appointment. Please try again.");
  } finally {
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
}

// Export functions to global scope
window.loadAppointmentsData = loadAppointmentsData;
