const contactBtn = document.getElementById("contactBtn");
const contactForm = document.getElementById("contact-form");

contactBtn.addEventListener("click", () => {
  contactForm.classList.toggle("show");
});
