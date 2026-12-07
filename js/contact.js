// Part E: Contact form validation.
const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");
const fields = [firstName, email, message, consent];

// Display a specific error beside the field.
function showError(input, text) {
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
  document.querySelector(`#${input.id}Feedback`).textContent = text;
}

// Remove the error from a corrected field.
function clearError(input) {
  input.classList.remove("is-invalid");
  input.removeAttribute("aria-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Check one field and return whether it is valid.
function validateField(input) {
  clearError(input);
  if (input === firstName && input.value.trim() === "") {
    showError(input, "Please enter your first name.");
  } else if (input === email && input.value.trim() === "") {
    showError(input, "Please enter your email address.");
  } else if (input === email && input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
  } else if (input === message && input.value.trim() === "") {
    showError(input, "Please enter a message.");
  } else if (input === message && input.value.trim().length < 10) {
    showError(input, "Your message must contain at least 10 characters.");
  } else if (input === consent && !input.checked) {
    showError(input, "Please agree to be contacted.");
  }
  return !input.classList.contains("is-invalid");
}

// Recheck fields with errors as the visitor corrects them.
for (const field of fields) {
  field.addEventListener("input", () => {
    if (field.classList.contains("is-invalid")) {
      validateField(field);
    }
  });
}

// Validate every field and confirm successful local submission.
form.addEventListener("submit", event => {
  event.preventDefault();
  confirmBox.classList.add("d-none");
  let firstInvalid = null;
  for (const field of fields) {
    if (!validateField(field) && firstInvalid === null) {
      firstInvalid = field;
    }
  }
  if (firstInvalid !== null) {
    firstInvalid.focus();
    return;
  }
  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! Your form is complete. This is a demo, so no message was sent.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});
