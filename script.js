// script.js

const modeToggle = document.getElementById("modeToggle");
const body = document.body;

// Apply saved mode immediately on page load (default to dark mode)
(function applySavedMode() {
  const savedMode = localStorage.getItem("mode");
  if (savedMode === "light") {
    body.classList.remove("dark");
    modeToggle.textContent = "🌙"; // Light mode active
  } else {
    // Default to dark mode
    body.classList.add("dark");
    localStorage.setItem("mode", "dark");
    modeToggle.textContent = "☀️"; // Dark mode active
  }
})();

// Toggle dark/light mode
modeToggle.addEventListener("click", () => {
  if (body.classList.contains("dark")) {
    body.classList.remove("dark");
    localStorage.setItem("mode", "light");
    modeToggle.textContent = "🌙";
  } else {
    body.classList.add("dark");
    localStorage.setItem("mode", "dark");
    modeToggle.textContent = "☀️";
  }
});

// Highlight active nav link
const navLinks = document.querySelectorAll("nav a");
const currentPage = location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Modal functions for certification badges
function openModal(imageSrc, imageCaption) {
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  
  modalImage.src = imageSrc;
  modalCaption.textContent = imageCaption;
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal(event) {
  const modal = document.getElementById("imageModal");
  modal.classList.remove("show");
  document.body.style.overflow = "auto";
}

// Close modal when pressing Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const modal = document.getElementById("imageModal");
    if (modal.classList.contains("show")) {
      closeModal();
    }
  }
});
