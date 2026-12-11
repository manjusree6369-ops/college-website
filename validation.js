/* ==========================================================================
   C. Abdul Hakeem College of Engineering and Technology (CAHCET)
   Form Validation Module (Contact, Admission, Registration, Student Login)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  setupContactForm();
  setupAdmissionForm();
  setupRegistrationForm();
  setupLoginForm();
  setupEventRegistration();
});

/* Shared Field Helpers */
function setFieldError(input, message) {
  input.classList.remove("is-valid");
  input.classList.add("is-invalid");
  const errEl = input.parentElement.querySelector(".error-msg");
  if (errEl) errEl.textContent = message;
}

function setFieldValid(input) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
  const errEl = input.parentElement.querySelector(".error-msg");
  if (errEl) errEl.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""));
}

/* --------------------------------------------------------------------------
   1. Contact Us Form Validation
   -------------------------------------------------------------------------- */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const feedback = document.getElementById("contactFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector("#contactName");
    const email = form.querySelector("#contactEmail");
    const subject = form.querySelector("#contactSubject");
    const message = form.querySelector("#contactMessage");

    if (name.value.trim().length < 3) {
      setFieldError(name, "Please enter your full name (at least 3 characters).");
      valid = false;
    } else {
      setFieldValid(name);
    }

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldValid(email);
    }

    if (subject.value.trim().length < 4) {
      setFieldError(subject, "Subject must be at least 4 characters.");
      valid = false;
    } else {
      setFieldValid(subject);
    }

    if (message.value.trim().length < 12) {
      setFieldError(message, "Message must be at least 12 characters.");
      valid = false;
    } else {
      setFieldValid(message);
    }

    if (!valid) {
      showFeedback(feedback, "error", "Please correct the highlighted errors before submitting.");
      return;
    }

    showFeedback(
      feedback,
      "success",
      `Thank you, ${name.value.trim()}! Your inquiry has been recorded. Our administrative desk will reply within 24 working hours.`
    );
    form.reset();
    form.querySelectorAll(".form-control").forEach((el) => el.classList.remove("is-valid"));
  });
}

/* --------------------------------------------------------------------------
   2. Admission Application Form Validation
   -------------------------------------------------------------------------- */
function setupAdmissionForm() {
  const form = document.getElementById("admissionForm");
  if (!form) return;

  const feedback = document.getElementById("admissionFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector("#appName");
    const email = form.querySelector("#appEmail");
    const phone = form.querySelector("#appPhone");
    const course = form.querySelector("#appCourse");
    const marks = form.querySelector("#appMarks");

    if (name.value.trim().length < 3) {
      setFieldError(name, "Enter applicant's full name.");
      valid = false;
    } else {
      setFieldValid(name);
    }

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email, "Enter a valid email address.");
      valid = false;
    } else {
      setFieldValid(email);
    }

    if (!isValidPhone(phone.value.trim())) {
      setFieldError(phone, "Enter a valid 10-digit Indian mobile number.");
      valid = false;
    } else {
      setFieldValid(phone);
    }

    if (!course.value) {
      setFieldError(course, "Please select a preferred engineering program.");
      valid = false;
    } else {
      setFieldValid(course);
    }

    const score = parseFloat(marks.value);
    if (isNaN(score) || score < 45 || score > 100) {
      setFieldError(marks, "Qualifying percentage must be between 45% and 100%.");
      valid = false;
    } else {
      setFieldValid(marks);
    }

    if (!valid) {
      showFeedback(feedback, "error", "Please review the application fields marked in red.");
      return;
    }

    const refId = "CAHCET-" + Math.floor(100000 + Math.random() * 900000);
    showFeedback(
      feedback,
      "success",
      `Application submitted successfully! Reference ID: ${refId}. Admissions office will contact ${phone.value.trim()} shortly.`
    );
    form.reset();
    form.querySelectorAll(".form-control").forEach((el) => el.classList.remove("is-valid"));
  });
}

/* --------------------------------------------------------------------------
   3. Student Registration Form Validation
   -------------------------------------------------------------------------- */
function setupRegistrationForm() {
  const form = document.getElementById("registrationForm");
  if (!form) return;

  const feedback = document.getElementById("registrationFeedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const fullName = form.querySelector("#regName");
    const dob = form.querySelector("#regDob");
    const email = form.querySelector("#regEmail");
    const mobile = form.querySelector("#regMobile");
    const dept = form.querySelector("#regDept");
    const password = form.querySelector("#regPassword");

    if (fullName.value.trim().length < 3) {
      setFieldError(fullName, "Enter student's full name.");
      valid = false;
    } else {
      setFieldValid(fullName);
    }

    if (!dob.value) {
      setFieldError(dob, "Select date of birth.");
      valid = false;
    } else {
      setFieldValid(dob);
    }

    if (!isValidEmail(email.value.trim())) {
      setFieldError(email, "Enter a valid email address.");
      valid = false;
    } else {
      setFieldValid(email);
    }

    if (!isValidPhone(mobile.value.trim())) {
      setFieldError(mobile, "Enter a valid 10-digit mobile number.");
      valid = false;
    } else {
      setFieldValid(mobile);
    }

    if (!dept.value) {
      setFieldError(dept, "Select your enrolled department.");
      valid = false;
    } else {
      setFieldValid(dept);
    }

    if (password.value.length < 6) {
      setFieldError(password, "Portal password must be at least 6 characters.");
      valid = false;
    } else {
      setFieldValid(password);
    }

    if (!valid) {
      showFeedback(feedback, "error", "Please fix the highlighted registration errors.");
      return;
    }

    showFeedback(
      feedback,
      "success",
      `Student Portal Registration complete for ${fullName.value.trim()} (${dept.value}). You may now log in via the Student Login page.`
    );
    form.reset();
    form.querySelectorAll(".form-control").forEach((el) => el.classList.remove("is-valid"));
  });
}

/* --------------------------------------------------------------------------
   4. Student Login Validation & Demo Portal Activation
   -------------------------------------------------------------------------- */
function setupLoginForm() {
  const form = document.getElementById("studentLoginForm");
  if (!form) return;

  const feedback = document.getElementById("loginFeedback");
  const demoFillBtn = document.getElementById("fillDemoCredentials");

  if (demoFillBtn) {
    demoFillBtn.addEventListener("click", () => {
      form.querySelector("#loginUsername").value = "21CAHCET042";
      form.querySelector("#loginPassword").value = "hakeem@2026";
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const username = form.querySelector("#loginUsername");
    const password = form.querySelector("#loginPassword");

    if (username.value.trim().length < 5) {
      setFieldError(username, "Enter a valid Register Number / Username (min 5 chars).");
      valid = false;
    } else {
      setFieldValid(username);
    }

    if (password.value.length < 6) {
      setFieldError(password, "Password must be at least 6 characters.");
      valid = false;
    } else {
      setFieldValid(password);
    }

    if (!valid) {
      showFeedback(feedback, "error", "Please enter valid student credentials.");
      return;
    }

    const uname = username.value.trim().toUpperCase();
    const pwd = password.value;

    // Accept demo student account or any valid formatted CAHCET register id
    if ((uname === "21CAHCET042" && pwd === "hakeem@2026") || (uname.startsWith("21") && pwd.length >= 6)) {
      const studentObj = {
        name: uname === "21CAHCET042" ? "Aaravindh Krishnan" : "CAHCET Scholar",
        regNo: uname,
        dept: "B.E. Computer Science and Engineering (III Year)"
      };
      sessionStorage.setItem("cahcet_student_user", JSON.stringify(studentObj));
      if (typeof window.activateStudentDashboard === "function") {
        window.activateStudentDashboard(studentObj);
      }
    } else {
      showFeedback(
        feedback,
        "error",
        "Invalid credentials. Click 'Use Demo Credentials' (21CAHCET042 / hakeem@2026) to preview the Student Dashboard."
      );
    }
  });
}

/* --------------------------------------------------------------------------
   5. Event Quick Registration Helper (Events Page)
   -------------------------------------------------------------------------- */
function setupEventRegistration() {
  const buttons = document.querySelectorAll("[data-register-event]");
  const feedback = document.getElementById("eventRegFeedback");
  if (!buttons.length || !feedback) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const eventName = btn.getAttribute("data-register-event");
      showFeedback(
        feedback,
        "success",
        `Spot reserved for "${eventName}"! Confirmation pass sent to your campus email.`
      );
      feedback.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

function showFeedback(container, type, msg) {
  if (!container) return;
  container.className = `form-feedback ${type}`;
  container.textContent = msg;
}
