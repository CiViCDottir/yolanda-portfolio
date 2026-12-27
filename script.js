const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. Fade sections in as they scroll into view */
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}

/* 2. Count up the headline number in the hero */
document.querySelectorAll("[data-count]").forEach((el) => {
  if (reduceMotion) return;

  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const duration = 1500;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }

  el.textContent = "0" + suffix;
  requestAnimationFrame(tick);
});