// script.js
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('nav ul');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Simple fade-in on scroll
const fadeEls = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

fadeEls.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(50px)";
  el.style.transition = "opacity 0.8s, transform 0.8s";
});
// Show/hide back to top button
const btn = document.getElementById("myBtn");

window.onscroll = function() {
  if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 40) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

window.topFunction = function() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
};
document.querySelector("form").addEventListener("submit", function(e) {
  const email = this.querySelector("[type=email]").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email.");
    e.preventDefault();
  }
});
document.querySelector("form").addEventListener("submit", function(e) {
  const email = this.querySelector("[type=email]").value;
  if (!email.includes("@")) {
    alert("Please enter a valid email.");
    e.preventDefault();
  }
});
