// Select the contact form and its fields
const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");


// Display an error message for an invalid field
function showError(input, text) {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");

    document.querySelector(`#${input.id}Feedback`).textContent = text;
}


// Clear the error message for a field
function clearError(input) {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");

    document.querySelector(`#${input.id}Feedback`).textContent = "";
}


// Validate the form when the Send button is clicked
form.addEventListener("submit", event => {
    event.preventDefault();

    let valid = true;

    clearError(firstName);
    clearError(email);
    clearError(message);
    clearError(consent);

    confirmBox.classList.add("d-none");

    if (firstName.value.trim() === "") {
        showError(firstName, "Please enter your first name.");
        valid = false;
    }

    if (email.validity.valueMissing) {
        showError(email, "Please enter your email.");
        valid = false;
    } else if (email.validity.typeMismatch) {
        showError(email, "Please enter a valid email address.");
        valid = false;
    }

    if (message.value.trim().length < 10) {
        showError(message, "Please enter at least 10 characters.");
        valid = false;
    }

    if (!consent.checked) {
        showError(consent, "Please agree to be contacted.");
        valid = false;
    }

    if (valid) {
        confirmBox.textContent =
            `Thanks, ${firstName.value}! Your form is complete. This is a demo, so no message was sent.`;

        confirmBox.classList.remove("d-none");

        form.reset();
    }
});