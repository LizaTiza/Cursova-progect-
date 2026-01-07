const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", e => {
  e.preventDefault();

  let valid = true;
  clearErrors();
  successMessage.style.display = "none";

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (name.value.trim().length < 2) {
    showError(name, "Мінімум 2 символи");
    valid = false;
  }

  if (!email.value.includes("@")) {
    showError(email, "Некоректний email");
    valid = false;
  }

  if (message.value.trim().length < 5) {
    showError(message, "Напишіть повідомлення");
    valid = false;
  }

  if (valid) {
    form.reset();
    successMessage.style.display = "block";
  }
});

function showError(input, message) {
  input.parentElement.querySelector(".error").textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
}
