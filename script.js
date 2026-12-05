// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

// Reveal sections and start counters when they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    if (entry.target.classList.contains("count")) animateCount(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll(".reveal, .count").forEach((el) => observer.observe(el));

function animateCount(el) {
  const target = Number(el.dataset.target);
  const start = performance.now();
  const duration = 1200;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Contact form validation (no backend in this demo)
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    const ok = field.checkValidity();
    field.classList.toggle("invalid", !ok);
    valid = valid && ok;
  });
  if (!valid) {
    status.textContent = "Please complete the highlighted fields.";
    status.className = "err";
    return;
  }
  const name = form.elements.name.value.trim();
  status.textContent = `Thanks, ${name}. This is a demo, so no message was sent.`;
  status.className = "ok";
  form.reset();
});
