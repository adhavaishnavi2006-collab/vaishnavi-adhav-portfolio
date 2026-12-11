const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

document.querySelector("#current-year").textContent =
  new Date().getFullYear();

// Open and close the mobile navigation menu.
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  const shouldOpen = !isExpanded;

  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  menuToggle.setAttribute(
    "aria-label",
    shouldOpen ? "Close navigation menu" : "Open navigation menu"
  );
  navLinks.classList.toggle("is-open", shouldOpen);
});

// Close the mobile menu after a navigation link is selected.
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Close the mobile menu when Escape is pressed.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.focus();
  }
});

const fields = [
  {
    input: document.querySelector("#full-name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your full name."
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address."
  },
  {
    input: document.querySelector("#subject"),
    error: document.querySelector("#subject-error"),
    message: "Please enter a subject."
  },
  {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    message: "Please enter a message."
  }
];

function validateField(field) {
  const value = field.input.value.trim();
  let errorMessage = "";

  if (!value) {
    errorMessage = field.message;
  } else if (
    field.input.type === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  ) {
    errorMessage = "Enter an email in a format like name@example.com.";
  }

  field.error.textContent = errorMessage;
  field.input.setAttribute("aria-invalid", String(Boolean(errorMessage)));

  return errorMessage === "";
}

// Show validation feedback when a field is left or corrected.
fields.forEach((field) => {
  field.input.addEventListener("blur", () => {
    validateField(field);
  });

  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") {
      validateField(field);
    }
  });
});

// Validate the form. This demo does not send or store messages.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formStatus.textContent = "";
  formStatus.classList.remove("error");

  const isFormValid = fields
    .map((field) => validateField(field))
    .every(Boolean);

  if (!isFormValid) {
    formStatus.textContent = "Please check the highlighted fields.";
    formStatus.classList.add("error");

    const firstInvalidField = fields.find(
      (field) => field.input.getAttribute("aria-invalid") === "true"
    );

    firstInvalidField.input.focus();
    return;
  }

  formStatus.textContent =
    "All fields are valid. This demo does not send or store your message.";
});