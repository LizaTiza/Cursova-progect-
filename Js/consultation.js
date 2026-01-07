const form = document.getElementById("consultForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", e => {
  e.preventDefault();

  let valid = true;
  clearErrors();
  successMessage.style.display = "none";

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const age = document.getElementById("age");
  const weight = document.getElementById("weight");
  const goal = document.getElementById("goal");

  if (name.value.trim().length < 2) {
    showError(name, "Мінімум 2 символи");
    valid = false;
  }

  if (!email.value.includes("@")) {
    showError(email, "Некоректний email");
    valid = false;
  }

  if (age.value <= 0) {
    showError(age, "Вік має бути більше 0");
    valid = false;
  }

  if (weight.value <= 0) {
    showError(weight, "Вага має бути більше 0");
    valid = false;
  }

  if (!goal.value) {
    showError(goal, "Оберіть мету");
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
