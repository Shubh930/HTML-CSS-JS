// Typing Animation
const typingElement = document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "Frontend Developer"
];

let roleIndex = 0;
let charIndex = 0;

function typeEffect() {

    if (charIndex < roles[roleIndex].length) {
        typingElement.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;

        setTimeout(typeEffect, 100);
    }
    else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {
        typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;

        setTimeout(eraseEffect, 50);
    }
    else {
        roleIndex++;

        if (roleIndex >= roles.length) {
            roleIndex = 0;
        }

        setTimeout(typeEffect, 300);
    }
}

window.onload = typeEffect;

// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});