// DOM Elements
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const header = document.getElementById("header");
const contactForm = document.getElementById("contact-form");
const appointmentForm = document.getElementById("appointment-form");
const testimonialTrack = document.getElementById("testimonial-track");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const dots = document.querySelectorAll(".dot");

// Doctor and Department Data
const departmentDoctors = {
  cardiology: [
    {
      id: "dr-sarah-johnson",
      name: "Dr. Sarah Johnson",
      title: "Senior Cardiologist",
    },
    {
      id: "dr-michael-brown",
      name: "Dr. Michael Brown",
      title: "Interventional Cardiologist",
    },
  ],
  orthopedics: [
    {
      id: "dr-robert-smith",
      name: "Dr. Robert Smith",
      title: "Orthopedic Surgeon",
    },
    {
      id: "dr-jennifer-davis",
      name: "Dr. Jennifer Davis",
      title: "Sports Medicine Specialist",
    },
  ],
  pediatrics: [
    { id: "dr-amutha", name: "Dr. Amutha", title: "Pediatrician" },
    {
      id: "dr-david-wilson",
      name: "Dr. David Wilson",
      title: "Pediatric Specialist",
    },
  ],
  neurology: [
    { id: "dr-michael-chen", name: "Dr. Michael Chen", title: "Neurologist" },
    {
      id: "dr-amanda-taylor",
      name: "Dr. Amanda Taylor",
      title: "Neurosurgeon",
    },
  ],
  dermatology: [
    { id: "dr-lisa-wang", name: "Dr. Lisa Wang", title: "Dermatologist" },
    {
      id: "dr-mark-anderson",
      name: "Dr. Mark Anderson",
      title: "Cosmetic Dermatologist",
    },
  ],
  emergency: [
    {
      id: "dr-james-wilson",
      name: "Dr. James Wilson",
      title: "Emergency Medicine",
    },
    {
      id: "dr-susan-martinez",
      name: "Dr. Susan Martinez",
      title: "Emergency Physician",
    },
  ],
};

// Doctor Availability Data
const doctorAvailability = {
  "dr-sarah-johnson": [
    {
      date: "20-09-2025",
      times: ["09:00", "10:00", "11:00", "14:00", "15:00"],
    },
    { date: "21-09-2025", times: ["09:30", "10:30", "13:30", "14:30"] },
    { date: "22-09-2025", times: ["09:00", "11:00", "14:00", "16:00"] },
    { date: "23-09-2025", times: ["10:00", "11:00", "15:00", "16:00"] },
    { date: "24-09-2025", times: ["09:00", "10:00", "14:00", "15:00"] },
  ],
  "dr-michael-brown": [
    { date: "20-09-2025", times: ["08:00", "09:00", "13:00", "15:00"] },
    { date: "21-09-2025", times: ["08:30", "10:00", "14:00", "16:00"] },
    { date: "22-09-2025", times: ["09:00", "10:00", "13:00", "14:00"] },
    { date: "23-09-2025", times: ["08:00", "11:00", "15:00"] },
    { date: "24-09-2025", times: ["09:00", "13:00", "14:00", "16:00"] },
  ],
  "dr-robert-smith": [
    {
      date: "20-09-2025",
      times: ["10:00", "11:00", "14:00", "15:00", "16:00"],
    },
    { date: "21-09-2025", times: ["09:00", "10:00", "13:00", "15:00"] },
    { date: "22-09-2025", times: ["08:00", "09:00", "14:00", "16:00"] },
    { date: "23-09-2025", times: ["10:00", "11:00", "13:00", "14:00"] },
    { date: "24-09-2025", times: ["09:00", "15:00", "16:00"] },
  ],
  "dr-jennifer-davis": [
    { date: "20-09-2025", times: ["09:00", "10:00", "13:00", "14:00"] },
    { date: "21-09-2025", times: ["08:00", "11:00", "15:00", "16:00"] },
    { date: "22-09-2025", times: ["09:00", "10:00", "14:00", "15:00"] },
    { date: "23-09-2025", times: ["08:00", "13:00", "16:00"] },
    { date: "24-09-2025", times: ["10:00", "11:00", "14:00", "15:00"] },
  ],
  "dr-amutha": [
    {
      date: "20-09-2025",
      times: ["08:00", "09:00", "10:00", "13:00", "14:00"],
    },
    { date: "21-09-2025", times: ["09:00", "10:00", "11:00", "15:00"] },
    { date: "22-09-2025", times: ["08:00", "13:00", "14:00", "16:00"] },
    { date: "23-09-2025", times: ["09:00", "10:00", "15:00", "16:00"] },
    { date: "24-09-2025", times: ["08:00", "11:00", "13:00", "14:00"] },
  ],
  "dr-david-wilson": [
    { date: "20-09-2025", times: ["10:00", "11:00", "15:00", "16:00"] },
    { date: "21-09-2025", times: ["08:00", "09:00", "13:00", "14:00"] },
    { date: "22-09-2025", times: ["10:00", "11:00", "15:00"] },
    { date: "23-09-2025", times: ["08:00", "09:00", "14:00", "16:00"] },
    { date: "24-09-2025", times: ["10:00", "13:00", "15:00", "16:00"] },
  ],
  "dr-michael-chen": [
    { date: "20-09-2025", times: ["09:00", "10:00", "14:00", "15:00"] },
    { date: "21-09-2025", times: ["08:00", "11:00", "13:00", "16:00"] },
    { date: "22-09-2025", times: ["09:00", "10:00", "15:00", "16:00"] },
    { date: "23-09-2025", times: ["08:00", "14:00", "15:00"] },
    { date: "24-09-2025", times: ["09:00", "10:00", "11:00", "13:00"] },
  ],
  "dr-amanda-taylor": [
    { date: "20-09-2025", times: ["08:00", "13:00", "14:00"] },
    { date: "21-09-2025", times: ["09:00", "10:00", "15:00", "16:00"] },
    { date: "22-09-2025", times: ["08:00", "11:00", "13:00", "14:00"] },
    { date: "23-09-2025", times: ["10:00", "15:00", "16:00"] },
    { date: "24-09-2025", times: ["08:00", "09:00", "14:00"] },
  ],
  "dr-lisa-wang": [
    {
      date: "20-09-2025",
      times: ["09:00", "10:00", "11:00", "14:00", "15:00"],
    },
    { date: "21-09-2025", times: ["08:00", "13:00", "16:00"] },
    { date: "22-09-2025", times: ["09:00", "10:00", "14:00", "15:00"] },
    { date: "23-09-2025", times: ["08:00", "11:00", "13:00", "16:00"] },
    { date: "24-09-2025", times: ["10:00", "14:00", "15:00"] },
  ],
  "dr-mark-anderson": [
    { date: "20-09-2025", times: ["10:00", "11:00", "15:00", "16:00"] },
    { date: "21-09-2025", times: ["09:00", "13:00", "14:00"] },
    { date: "22-09-2025", times: ["08:00", "10:00", "11:00", "16:00"] },
    { date: "23-09-2025", times: ["09:00", "14:00", "15:00"] },
    { date: "24-09-2025", times: ["08:00", "13:00", "16:00"] },
  ],
  "dr-james-wilson": [
    { date: "20-09-2025", times: ["08:00", "12:00", "16:00", "20:00"] },
    { date: "21-09-2025", times: ["08:00", "12:00", "16:00", "20:00"] },
    { date: "22-09-2025", times: ["08:00", "12:00", "16:00", "20:00"] },
    { date: "23-09-2025", times: ["08:00", "12:00", "16:00", "20:00"] },
    { date: "24-09-2025", times: ["08:00", "12:00", "16:00", "20:00"] },
  ],
  "dr-susan-martinez": [
    { date: "20-09-2025", times: ["06:00", "10:00", "14:00", "18:00"] },
    { date: "21-09-2025", times: ["06:00", "10:00", "14:00", "18:00"] },
    { date: "22-09-2025", times: ["06:00", "10:00", "14:00", "18:00"] },
    { date: "23-09-2025", times: ["06:00", "10:00", "14:00", "18:00"] },
    { date: "24-09-2025", times: ["06:00", "10:00", "14:00", "18:00"] },
  ],
};

// Mobile Navigation
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Header scroll effect
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  // Scroll animations
  animateOnScroll();

  lastScrollY = window.scrollY;
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerHeight = 80;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Scroll animations
function animateOnScroll() {
  const elements = document.querySelectorAll(
    ".service-card, .doctor-card, .feature, .contact-item"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("fade-in");
    }
  });
}

// Testimonials Slider
let currentSlide = 0;
const totalSlides = 3;

function showSlide(index) {
  const cards = document.querySelectorAll(".testimonial-card");
  const offset = -index * 100;

  // Remove active class from all cards
  cards.forEach((card) => card.classList.remove("active"));

  // Add active class to current card
  if (cards[index]) {
    cards[index].classList.add("active");
  }

  // Update dots
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  // Move slider
  testimonialTrack.style.transform = `translateX(${offset}%)`;

  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
}

// Event listeners for testimonial navigation
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// Dots navigation
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
  });
});

// Auto-advance testimonials
let testimonialInterval = setInterval(nextSlide, 5000);

// Pause auto-advance on hover
document
  .querySelector(".testimonials-slider")
  .addEventListener("mouseenter", () => {
    clearInterval(testimonialInterval);
  });

document
  .querySelector(".testimonials-slider")
  .addEventListener("mouseleave", () => {
    testimonialInterval = setInterval(nextSlide, 5000);
  });

// Contact Form Validation
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Clear previous errors
  clearErrors();

  // Get form data
  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const phone = formData.get("phone").trim();
  const service = formData.get("service");
  const message = formData.get("message").trim();

  let isValid = true;

  // Validate name
  if (!name) {
    showError("name-error", "Full name is required");
    isValid = false;
  } else if (name.length < 2) {
    showError("name-error", "Name must be at least 2 characters");
    isValid = false;
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    showError("email-error", "Email is required");
    isValid = false;
  } else if (!emailRegex.test(email)) {
    showError("email-error", "Please enter a valid email address");
    isValid = false;
  }

  // Validate phone
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
  if (!phone) {
    showError("phone-error", "Phone number is required");
    isValid = false;
  } else if (!phoneRegex.test(phone)) {
    showError("phone-error", "Please enter a valid phone number");
    isValid = false;
  }

  // Validate service selection
  if (!service) {
    showError("service-error", "Please select a service");
    isValid = false;
  }

  // Validate message
  if (!message) {
    showError("message-error", "Message is required");
    isValid = false;
  } else if (message.length < 10) {
    showError("message-error", "Message must be at least 10 characters");
    isValid = false;
  }

  if (isValid) {
    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      alert("Thank you for your message! We will get back to you soon.");
      contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 2000);
  }
});

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

function clearErrors() {
  const errorElements = document.querySelectorAll(".error-message");
  errorElements.forEach((element) => {
    element.textContent = "";
    element.style.display = "none";
  });
}

// Real-time form validation
const formInputs = contactForm.querySelectorAll("input, select, textarea");
formInputs.forEach((input) => {
  input.addEventListener("blur", function () {
    validateField(this);
  });

  input.addEventListener("input", function () {
    // Clear error when user starts typing
    const errorId = this.id + "-error";
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
      errorElement.style.display = "none";
    }
  });
});

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name;
  const errorId = field.id + "-error";

  switch (fieldName) {
    case "name":
      if (!value) {
        showError(errorId, "Full name is required");
      } else if (value.length < 2) {
        showError(errorId, "Name must be at least 2 characters");
      }
      break;

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        showError(errorId, "Email is required");
      } else if (!emailRegex.test(value)) {
        showError(errorId, "Please enter a valid email address");
      }
      break;

    case "phone":
      const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
      if (!value) {
        showError(errorId, "Phone number is required");
      } else if (!phoneRegex.test(value)) {
        showError(errorId, "Please enter a valid phone number");
      }
      break;

    case "service":
      if (!value) {
        showError(errorId, "Please select a service");
      }
      break;

    case "message":
      if (!value) {
        showError(errorId, "Message is required");
      } else if (value.length < 10) {
        showError(errorId, "Message must be at least 10 characters");
      }
      break;
  }
}

// Appointment Form Functionality
if (appointmentForm) {
  const departmentSelect = document.getElementById("department");
  const doctorSelect = document.getElementById("doctor");
  const dateInput = document.getElementById("appointment-date");
  const timeSelect = document.getElementById("appointment-time");
  const statusDiv = document.getElementById("appointment-status");

  // Set minimum date to today
  const today = new Date();
  const minDate = today.toISOString().split("T")[0];
  dateInput.min = minDate;

  // Set maximum date to 30 days from today
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  dateInput.max = maxDate.toISOString().split("T")[0];

  // Department change handler
  departmentSelect.addEventListener("change", function () {
    const selectedDepartment = this.value;

    // Clear and reset dependent fields
    doctorSelect.innerHTML = '<option value="">Choose Doctor</option>';
    timeSelect.innerHTML =
      '<option value="">Select date and doctor first</option>';
    timeSelect.disabled = true;
    hideStatus();

    if (selectedDepartment && departmentDoctors[selectedDepartment]) {
      doctorSelect.disabled = false;

      // Populate doctors for selected department
      departmentDoctors[selectedDepartment].forEach((doctor) => {
        const option = document.createElement("option");
        option.value = doctor.id;
        option.textContent = `${doctor.name} - ${doctor.title}`;
        doctorSelect.appendChild(option);
      });
    } else {
      doctorSelect.disabled = true;
    }
  });

  // Doctor or Date change handler
  function updateAvailableTimes() {
    const selectedDoctor = doctorSelect.value;
    const selectedDate = dateInput.value;

    timeSelect.innerHTML = '<option value="">Choose available time</option>';
    timeSelect.disabled = true;

    if (selectedDoctor && selectedDate && doctorAvailability[selectedDoctor]) {
      const availability = doctorAvailability[selectedDoctor].find(
        (slot) => slot.date === selectedDate
      );

      if (availability && availability.times.length > 0) {
        timeSelect.disabled = false;

        availability.times.forEach((time) => {
          const option = document.createElement("option");
          option.value = time;
          option.textContent = formatTime(time);
          timeSelect.appendChild(option);
        });

        showStatus(
          `${availability.times.length} time slots available for ${formatDate(
            selectedDate
          )}`,
          "info"
        );
      } else {
        showStatus(
          "No available time slots for the selected date. Please choose another date.",
          "error"
        );
      }
    }
  }

  doctorSelect.addEventListener("change", updateAvailableTimes);
  dateInput.addEventListener("change", updateAvailableTimes);

  // Form submission
  appointmentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous errors
    clearAppointmentErrors();

    // Get form data
    const formData = new FormData(appointmentForm);
    const patientName = formData.get("patientName").trim();
    const email = formData.get("email").trim();
    const phone = formData.get("phone").trim();
    const department = formData.get("department");
    const doctor = formData.get("doctor");
    const date = formData.get("date");
    const time = formData.get("time");
    const notes = formData.get("notes").trim();

    let isValid = true;

    // Validate required fields
    if (!patientName) {
      showAppointmentError("patient-name-error", "Patient name is required");
      isValid = false;
    } else if (patientName.length < 2) {
      showAppointmentError(
        "patient-name-error",
        "Name must be at least 2 characters"
      );
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      showAppointmentError("patient-email-error", "Email is required");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      showAppointmentError(
        "patient-email-error",
        "Please enter a valid email address"
      );
      isValid = false;
    }

    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    if (!phone) {
      showAppointmentError("patient-phone-error", "Phone number is required");
      isValid = false;
    } else if (!phoneRegex.test(phone)) {
      showAppointmentError(
        "patient-phone-error",
        "Please enter a valid phone number"
      );
      isValid = false;
    }

    if (!department) {
      showAppointmentError("department-error", "Please select a department");
      isValid = false;
    }

    if (!doctor) {
      showAppointmentError("doctor-error", "Please select a doctor");
      isValid = false;
    }

    if (!date) {
      showAppointmentError("appointment-date-error", "Please select a date");
      isValid = false;
    }

    if (!time) {
      showAppointmentError("appointment-time-error", "Please select a time");
      isValid = false;
    }

    if (isValid) {
      // Check availability one more time
      const isAvailable = checkAvailability(doctor, date, time);

      if (isAvailable) {
        // Simulate booking process
        const submitBtn = appointmentForm.querySelector(".appointment-btn");
        const originalContent = submitBtn.innerHTML;

        submitBtn.innerHTML = '<div class="loading-spinner"></div> Booking...';
        submitBtn.disabled = true;

        setTimeout(() => {
          const doctorName = getDoctorName(doctor);
          const formattedDate = formatDate(date);
          const formattedTime = formatTime(time);

          showStatus(
            `✅ Appointment confirmed with ${doctorName} on ${formattedDate} at ${formattedTime}. You will receive a confirmation email shortly.`,
            "success"
          );

          // Reset form
          appointmentForm.reset();
          doctorSelect.disabled = true;
          timeSelect.disabled = true;
          doctorSelect.innerHTML =
            '<option value="">First select a department</option>';
          timeSelect.innerHTML =
            '<option value="">Select date and doctor first</option>';

          submitBtn.innerHTML = originalContent;
          submitBtn.disabled = false;

          // Scroll to status message
          statusDiv.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 2000);
      } else {
        const doctorName = getDoctorName(doctor);
        const formattedDate = formatDate(date);
        const formattedTime = formatTime(time);

        showStatus(
          `❌ Sorry, ${doctorName} is not available on ${formattedDate} at ${formattedTime}. Please choose another slot.`,
          "error"
        );
      }
    }
  });
}

// Helper Functions for Appointment System
function checkAvailability(doctorId, date, time) {
  if (!doctorAvailability[doctorId]) return false;

  const availability = doctorAvailability[doctorId].find(
    (slot) => slot.date === date
  );
  return availability && availability.times.includes(time);
}

function getDoctorName(doctorId) {
  for (const department in departmentDoctors) {
    const doctor = departmentDoctors[department].find(
      (doc) => doc.id === doctorId
    );
    if (doctor) return doctor.name;
  }
  return "Doctor";
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTime(timeString) {
  const [hours, minutes] = timeString.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

function showStatus(message, type) {
  const statusDiv = document.getElementById("appointment-status");
  statusDiv.className = `appointment-status ${type}`;
  statusDiv.innerHTML = message;
  statusDiv.style.display = "block";
}

function hideStatus() {
  const statusDiv = document.getElementById("appointment-status");
  statusDiv.style.display = "none";
}

function showAppointmentError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = "block";
  }
}

function clearAppointmentErrors() {
  const errorElements = appointmentForm.querySelectorAll(".error-message");
  errorElements.forEach((element) => {
    element.textContent = "";
    element.style.display = "none";
  });
}

// Initialize page
document.addEventListener("DOMContentLoaded", function () {
  // Show first testimonial
  showSlide(0);

  // Initial scroll animation check
  animateOnScroll();

  // Add loading animation to page
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// Add scroll-to-top functionality
let scrollToTopBtn;

function createScrollToTopBtn() {
  scrollToTopBtn = document.createElement("button");
  scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: linear-gradient(135deg, #1E90FF, #0D6EFD);
        color: white;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
        z-index: 1000;
    `;

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  scrollToTopBtn.addEventListener("mouseenter", () => {
    scrollToTopBtn.style.transform = "scale(1.1)";
    scrollToTopBtn.style.boxShadow = "0 8px 20px rgba(30, 144, 255, 0.3)";
  });

  scrollToTopBtn.addEventListener("mouseleave", () => {
    scrollToTopBtn.style.transform = "scale(1)";
    scrollToTopBtn.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
  });

  document.body.appendChild(scrollToTopBtn);
}

// Show/hide scroll to top button
window.addEventListener("scroll", () => {
  if (!scrollToTopBtn) {
    createScrollToTopBtn();
  }

  if (window.scrollY > 300) {
    scrollToTopBtn.style.opacity = "1";
    scrollToTopBtn.style.visibility = "visible";
  } else {
    scrollToTopBtn.style.opacity = "0";
    scrollToTopBtn.style.visibility = "hidden";
  }
});

// Add keyboard navigation for accessibility
document.addEventListener("keydown", function (e) {
  // Escape key closes mobile menu
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }

  // Arrow keys for testimonial navigation
  if (e.key === "ArrowLeft") {
    prevSlide();
  } else if (e.key === "ArrowRight") {
    nextSlide();
  }
});

// Intersection Observer for better scroll animations
if ("IntersectionObserver" in window) {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document
    .querySelectorAll(".service-card, .doctor-card, .feature, .contact-item")
    .forEach((el) => {
      observer.observe(el);
    });
}
document.addEventListener("DOMContentLoaded", () => {
  const departmentSelect = document.getElementById("department");
  const doctorSelect = document.getElementById("doctor");
  const dateInput = document.getElementById("appointment-date");
  const timeSelect = document.getElementById("appointment-time");

  // Dummy data: Doctors based on department
  const doctors = {
    cardiology: ["Dr. Naren Prasath", "Dr. Rajesh Kumar"],
    orthopedics: ["Dr. Ravi Sharma", "Dr. Anjali Mehta"],
    pediatrics: ["Dr. Amutha", "Dr. Priya"],
    neurology: ["Dr. Nancy Crizilda", "Dr. Vinay"],
    dermatology: ["Dr. Sneha Kapoor", "Dr. Rohit Singh"],
    emergency: ["Dr. Emergency Team"],
  };

  // Dummy data: Time slots
  const availableTimes = [
    "09:00 AM",
    "10:30 AM",
    "12:00 PM",
    "02:00 PM",
    "03:30 PM",
    "05:00 PM",
  ];

  // When department changes → populate doctor dropdown
  departmentSelect.addEventListener("change", () => {
    const selectedDept = departmentSelect.value;

    doctorSelect.innerHTML = ""; // Clear previous options
    timeSelect.innerHTML = `<option value="">Select date and doctor first</option>`;
    timeSelect.disabled = true; // Reset time dropdown

    if (selectedDept) {
      doctorSelect.disabled = false;
      doctorSelect.innerHTML = `<option value="">Choose Doctor</option>`;
      doctors[selectedDept].forEach((doc) => {
        const option = document.createElement("option");
        option.value = doc;
        option.textContent = doc;
        doctorSelect.appendChild(option);
      });
    } else {
      doctorSelect.disabled = true;
      doctorSelect.innerHTML = `<option value="">First select a department</option>`;
    }
  });

  // Enable time dropdown only after doctor and date are selected
  function enableTimeSlots() {
    if (doctorSelect.value && dateInput.value) {
      timeSelect.disabled = false;
      timeSelect.innerHTML = `<option value="">Choose Time Slot</option>`;
      availableTimes.forEach((time) => {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = time;
        timeSelect.appendChild(option);
      });
    }
  }

  doctorSelect.addEventListener("change", enableTimeSlots);
  dateInput.addEventListener("change", enableTimeSlots);
});
