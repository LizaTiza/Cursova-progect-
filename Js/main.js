// елементи модалки
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const calcBtn = document.getElementById("calc");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

calcBtn.addEventListener("click", () => {
  const weight = parseFloat(document.getElementById("weight").value);
  const goal = document.getElementById("goal").value;
  const result = document.getElementById("result");

  if (!weight || weight <= 0) {
    result.innerText = "Введіть коректну вагу!";
    return;
  }

  const grams = goal === "slim" ? weight * 25 : weight * 40;

  result.innerHTML = `
    Вашому коту потрібно <b>${grams.toFixed(0)} г</b> корму на день
  `;
});
// Фейковое API для программы
function getProgramRecommendation(weight, goal) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const recommendation = goal === "slim"
        ? `Рекомендовано Cat Energy Slim для кота ${weight} кг`
        : `Рекомендовано Cat Energy Pro для кота ${weight} кг`;
      resolve({ recommendation });
    }, 500); // имитация задержки сети
  });
}

// Фейковое API для консультации
function submitConsultation(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        message: `Дякуємо, ${data.name}! Наш спеціаліст зв'яжеться з вами.`,
        recommendation: data.goal === "slim"
          ? `Рекомендовано Cat Energy Slim для кота ${data.weight} кг`
          : `Рекомендовано Cat Energy Pro для кота ${data.weight} кг`
      });
    }, 500);
  });
}


