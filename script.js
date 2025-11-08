// Select elements
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");
const form = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

// Open mobile menu
menuBtn.addEventListener("click", () => {
  mobileMenu.style.display = "flex";
});

// Close mobile menu
closeMenu.addEventListener("click", () => {
  mobileMenu.style.display = "none";
});

// Contact form message
form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusMsg.innerText = "✅ Message Sent Successfully! I will contact you soon.";
  statusMsg.style.color = "#28a745";
  form.reset();
});

