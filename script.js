// Прелоадер
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 650);
});

// Рабочее мобильное меню
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Смена настроения сайта
const moodBtn = document.getElementById("moodBtn");

moodBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mood");

  if (document.body.classList.contains("light-mood")) {
    moodBtn.textContent = "Вернуть тьму";
  } else {
    moodBtn.textContent = "Сменить настроение";
  }
});

// Glow-курсор
const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = event.clientX + "px";
  cursorGlow.style.top = event.clientY + "px";
});

// Падающие лепестки сакуры
const sakuraLayer = document.getElementById("sakuraLayer");

function createPetal() {
  const petal = document.createElement("span");
  petal.classList.add("petal");
  petal.textContent = Math.random() > 0.5 ? "✦" : "❀";

  const size = Math.random() * 14 + 12;
  const start = Math.random() * 100;
  const duration = Math.random() * 6 + 6;
  const drift = (Math.random() * 220 - 110) + "px";

  petal.style.left = start + "vw";
  petal.style.fontSize = size + "px";
  petal.style.animationDuration = duration + "s";
  petal.style.setProperty("--drift", drift);

  sakuraLayer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, duration * 1000);
}

setInterval(createPetal, 280);

// Анимация появления секций при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.18
});

document.querySelectorAll(".reveal").forEach((section) => {
  observer.observe(section);
});
