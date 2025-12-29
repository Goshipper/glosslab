document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Smooth-scroll for in-page anchors.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", evt => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const el = document.querySelector(targetId);
      if (!el) return;
      evt.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Reveal cards/steps as they enter the viewport.
  const revealables = document.querySelectorAll(".card, .step");
  if ("IntersectionObserver" in window && revealables.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealables.forEach(el => observer.observe(el));
  } else {
    revealables.forEach(el => el.classList.add("visible"));
  }
}); 


