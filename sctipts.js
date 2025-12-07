const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const contactForm = document.getElementById("contact-form-id");
const messageDiv = document.getElementById("form-message");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      messageDiv.textContent = "Please fill all fields.";
      messageDiv.style.color = "red";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      messageDiv.textContent = "Please enter a valid email.";
      messageDiv.style.color = "red";
      return;
    }

    messageDiv.textContent = "Message sent!";
    messageDiv.style.color = "green";
    contactForm.reset();
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
