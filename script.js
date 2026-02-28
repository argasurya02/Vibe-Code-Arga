/**
 * Main JavaScript File for Portfolio
 * Handles Theme Toggling, Mobile Menu, and Smooth Scrolling
 */

// 1. Dark/Light Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

// Check for saved theme in localStorage, default to 'light'
const savedTheme = localStorage.getItem("theme") || "light";
htmlElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggleBtn.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  // Set new theme and save to local storage
  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update Button Icon
  updateThemeIcon(newTheme);
});

// Helper function to update the icon text
function updateThemeIcon(theme) {
  themeToggleBtn.textContent = theme === "light" ? "🌙" : "☀️";
}

// 2. Hamburger Menu Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// 3. Smooth Scrolling for Navigation Links
// Select all anchor tags that start with a hash (#)
const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault(); // Prevent default instant jump

    const targetId = this.getAttribute("href");

    // Skip if href is exactly '#'
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      // Smoothly scroll to the target section
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // Close the mobile menu automatically upon clicking a link
      if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
      }
    }
  });
});

// 4. Update Footer Year dynamically
document.getElementById("year").textContent = new Date().getFullYear();

// 5. Prevent Form Default Submission (For demo purposes)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for your message! This is a demo form.");
    contactForm.reset();
  });
}
