// DOM manipulation: get the form and fields by their id
  var form = document.getElementById("contactForm");

  // Show an error message below a field and mark it invalid
  function showError(input, errorId, message) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    var error = document.getElementById(errorId);
    error.textContent = message;
    error.style.display = "block";
    return false;
  }

  // Clear the error message and mark the field valid
  function showValid(input, errorId) {
    input.classList.add("valid");
    input.classList.remove("invalid");
    var error = document.getElementById(errorId);
    error.textContent = "";
    error.style.display = "none";
    return true;
  }

  // 1. Validate mandatory field: name (letters and spaces, minimum 3 characters)
  function validateName() {
    var name = document.getElementById("name");
    var value = name.value.trim();
    if (value === "") {
      return showError(name, "nameError", "Name is required.");
    }
    if (!/^[A-Za-z ]{3,}$/.test(value)) {
      return showError(name, "nameError", "Name must contain only letters and at least 3 characters.");
    }
    return showValid(name, "nameError");
  }

  // 2. Validate email format using a regular expression
  function validateEmail() {
    var email = document.getElementById("email");
    var value = email.value.trim();
    if (value === "") {
      return showError(email, "emailError", "Email is required.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return showError(email, "emailError", "Enter a valid email address, for example name@example.com.");
    }
    return showValid(email, "emailError");
  }

  // 3. Validate phone number: exactly 10 digits
  function validatePhone() {
    var phone = document.getElementById("phone");
    var value = phone.value.trim();
    if (value === "") {
      return showError(phone, "phoneError", "Phone number is required.");
    }
    if (!/^[0-9]{10}$/.test(value)) {
      return showError(phone, "phoneError", "Phone number must contain exactly 10 digits.");
    }
    return showValid(phone, "phoneError");
  }

  // 4. Validate password length and complexity
  function validatePassword() {
    var password = document.getElementById("password");
    var value = password.value;
    if (value === "") {
      return showError(password, "passwordError", "Password is required.");
    }
    if (value.length < 8) {
      return showError(password, "passwordError", "Password must be at least 8 characters long.");
    }
    if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/[0-9]/.test(value)) {
      return showError(password, "passwordError", "Password must contain an uppercase letter, a lowercase letter and a number.");
    }
    return showValid(password, "passwordError");
  }

  // 5. Validate that confirm password matches password
  function validateConfirmPassword() {
    var confirm = document.getElementById("confirmPassword");
    var password = document.getElementById("password");
    if (confirm.value === "") {
      return showError(confirm, "confirmError", "Please confirm your password.");
    }
    if (confirm.value !== password.value) {
      return showError(confirm, "confirmError", "Passwords do not match.");
    }
    return showValid(confirm, "confirmError");
  }

  // 6. Validate mandatory field: message (minimum 10 characters)
  function validateMessage() {
    var message = document.getElementById("message");
    var value = message.value.trim();
    if (value === "") {
      return showError(message, "messageError", "Message is required.");
    }
    if (value.length < 10) {
      return showError(message, "messageError", "Message must contain at least 10 characters.");
    }
    return showValid(message, "messageError");
  }

  // Event handling: validate each field as the user types (input event)
  document.getElementById("name").addEventListener("input", validateName);
  document.getElementById("email").addEventListener("input", validateEmail);
  document.getElementById("phone").addEventListener("input", validatePhone);
  document.getElementById("password").addEventListener("input", validatePassword);
  document.getElementById("confirmPassword").addEventListener("input", validateConfirmPassword);
  document.getElementById("message").addEventListener("input", validateMessage);

  // Event handling: validate all fields on submit, without reloading the page
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the form from reloading the webpage

    var isNameValid = validateName();
    var isEmailValid = validateEmail();
    var isPhoneValid = validatePhone();
    var isPasswordValid = validatePassword();
    var isConfirmValid = validateConfirmPassword();
    var isMessageValid = validateMessage();

    var success = document.getElementById("success");

    // Display success message only when all validations pass
    if (isNameValid && isEmailValid && isPhoneValid &&
        isPasswordValid && isConfirmValid && isMessageValid) {
      var name = document.getElementById("name").value.trim();
      success.textContent = "Success! Thank you, " + name + ". Your message has been submitted successfully.";
      success.style.display = "block";
      form.reset(); // Clear all fields after successful submission
    } else {
      success.style.display = "none";
    }
  });

// Dashboard: Alerts button goes to Notifications
document.getElementById("alertsBtn").addEventListener("click", function () {
  document.getElementById("notifications").scrollIntoView({ behavior: "smooth" });
});

// Dashboard: Clear button removes notifications and badge
document.getElementById("clearBtn").addEventListener("click", function (event) {
  event.preventDefault();
  document.querySelectorAll("#notifications .dash-row").forEach(function (row) { row.remove(); });
  document.getElementById("alertBadge").style.display = "none";
});

// Dashboard: search filters projects while typing
document.getElementById("dashSearch").addEventListener("input", function () {
  var text = this.value.toLowerCase();
  document.querySelectorAll("#dashProjects .dash-row").forEach(function (row) {
    row.style.display = row.textContent.toLowerCase().includes(text) ? "flex" : "none";
  });
});
