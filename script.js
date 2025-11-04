function showError(input, message, errorId) {
  document.getElementById(errorId).innerText = message;
  input.classList.add("error-input");
  input.classList.remove("success-input");
}

function showSuccess(input, errorId) {
  document.getElementById(errorId).innerText = "";
  input.classList.remove("error-input");
  input.classList.add("success-input");
}

document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let valid = true;

  let name = document.getElementById("name");
  if (!/^[A-Za-z ]+$/.test(name.value.trim())) {
    showError(name, "Name must contain only letters.", "nameError");
    valid = false;
  } else showSuccess(name, "nameError");

  let mobile = document.getElementById("mobileno");
  if (mobile.value.trim().length !== 10 || isNaN(mobile.value)) {
    showError(mobile, "Enter a valid 10-digit number", "mobileError");
    valid = false;
  } else showSuccess(mobile, "mobileError");

  let email = document.getElementById("email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    showError(email, "Enter a valid email", "emailError");
    valid = false;
  } else showSuccess(email, "emailError");

  let address = document.getElementById("address");
  if (address.value.trim() === "") {
    showError(address, "Address is required", "addressError");
    valid = false;
  } else showSuccess(address, "addressError");

  let gender = document.querySelector("input[name='gender']:checked");
  if (!gender) {
    document.getElementById("genderError").innerText = "Select gender";
    valid = false;
  } else document.getElementById("genderError").innerText = "";

  let college = document.getElementById("collegename");
  if (college.value.trim() === "") {
    showError(college, "College name is required", "collegeError");
    valid = false;
  } else showSuccess(college, "collegeError");

  let branch = document.getElementById("branch");
  if (branch.value === "Choose Branch") {
    document.getElementById("branchError").innerText = "Select branch";
    valid = false;
  } else document.getElementById("branchError").innerText = "";

  let role = document.getElementById("role");
  if (role.value.trim() === "") {
    showError(role, "Enter your role", "roleError");
    valid = false;
  } else showSuccess(role, "roleError");

  let feedback = document.getElementById("feedback");
  if (feedback.value.trim() === "") {
    showError(feedback, "Feedback is required", "feedbackError");
    valid = false;
  } else showSuccess(feedback, "feedbackError");

  if (valid) {
    alert("Form Submitted Successfully!");
    document.getElementById("myForm").reset();
  }
});function showError(input, message, errorId) {
  document.getElementById(errorId).innerText = message;
  input.classList.add("error-input");
  input.classList.remove("success-input");
}

function showSuccess(input, errorId) {
  document.getElementById(errorId).innerText = "";
  input.classList.remove("error-input");
  input.classList.add("success-input");
}

document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let valid = true;

  let name = document.getElementById("name");
  if (!/^[A-Za-z ]+$/.test(name.value.trim())) {
    showError(name, "Name must contain only letters.", "nameError");
    valid = false;
  } else showSuccess(name, "nameError");

  let mobile = document.getElementById("mobileno");
  if (mobile.value.trim().length !== 10 || isNaN(mobile.value)) {
    showError(mobile, "Enter a valid 10-digit number", "mobileError");
    valid = false;
  } else showSuccess(mobile, "mobileError");

  let email = document.getElementById("email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    showError(email, "Enter a valid email", "emailError");
    valid = false;
  } else showSuccess(email, "emailError");

  let address = document.getElementById("address");
  if (address.value.trim() === "") {
    showError(address, "Address is required", "addressError");
    valid = false;
  } else showSuccess(address, "addressError");

  let gender = document.querySelector("input[name='gender']:checked");
  if (!gender) {
    document.getElementById("genderError").innerText = "Select gender";
    valid = false;
  } else document.getElementById("genderError").innerText = "";

  let college = document.getElementById("collegename");
  if (college.value.trim() === "") {
    showError(college, "College name is required", "collegeError");
    valid = false;
  } else showSuccess(college, "collegeError");

  let branch = document.getElementById("branch");
  if (branch.value === "Choose Branch") {
    document.getElementById("branchError").innerText = "Select branch";
    valid = false;
  } else document.getElementById("branchError").innerText = "";

  let role = document.getElementById("role");
  if (role.value.trim() === "") {
    showError(role, "Enter your role", "roleError");
    valid = false;
  } else showSuccess(role, "roleError");

  let feedback = document.getElementById("feedback");
  if (feedback.value.trim() === "") {
    showError(feedback, "Feedback is required", "feedbackError");
    valid = false;
  } else showSuccess(feedback, "feedbackError");

  if (valid) {
    alert("Form Submitted Successfully!");
    document.getElementById("myForm").reset();
  }
});