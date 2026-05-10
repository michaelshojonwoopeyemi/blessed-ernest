/* ============================================
   SCROLL REVEAL — IntersectionObserver
   ============================================ */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal, .reveal-left").forEach((el) => {
  revealObserver.observe(el);
});

/* ============================================
   STAT COUNT-UP ANIMATION
   ============================================ */

function animateCount(el) {
  const raw = el.getAttribute("data-target");
  const isPercent = raw.includes("%");
  const target = parseInt(raw);
  const duration = 1800;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current + (isPercent ? "%" : "");
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-number[data-target]").forEach((el) => {
  statObserver.observe(el);
});

/* ============================================
   NAVBAR — scroll shadow
   ============================================ */

const navbar = document.querySelector(".navbar-11");
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = "0 4px 32px rgba(0,0,0,0.45)";
    navbar.style.backdropFilter = "blur(8px)";
  } else {
    navbar.style.boxShadow = "none";
    navbar.style.backdropFilter = "none";
  }
});
