
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. MOBILE NAVIGATION
  // =====================================

  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "✕" : "☰";
    });

    navList.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navList.classList.remove("active");
        navToggle.textContent = "☰";
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  // =====================================
  // 2. SMOOTH SCROLLING
  // =====================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // =====================================
  // 3. ANIMATED STARFIELD
  // =====================================

  const canvas = document.getElementById("starfield");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let stars = [];
  let animationFrame;

  function resizeCanvas() {

    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = Array.from(
      { length: Math.min(110, Math.floor(window.innerWidth / 9)) },
      () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.35 + 0.08,
        opacity: Math.random() * 0.65 + 0.2
      })
    );

  }

  function drawStars() {

    if (!ctx || !canvas) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    stars.forEach(star => {

      star.y -= star.speed;

      if (star.y < 0) {
        star.y = window.innerHeight;
        star.x = Math.random() * window.innerWidth;
      }

      ctx.beginPath();

      ctx.arc(
        star.x,
        star.y,
        star.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(210,190,255,${star.opacity})`;
      ctx.fill();

    });

    animationFrame = requestAnimationFrame(drawStars);

  }

  if (canvas && ctx) {
    resizeCanvas();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawStars();
    }
  }

  window.addEventListener("resize", resizeCanvas);


  // =====================================
  // 4. SCROLL REVEAL ANIMATIONS
  // =====================================

  const revealElements = document.querySelectorAll(
    ".glass-card, .section-heading"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });
  } else {

    revealElements.forEach(element => {
      element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));

  }


  // =====================================
  // 5. 3D MOUSE TILT EFFECT
  // =====================================

  const tiltCards = document.querySelectorAll(
    ".skill-card, .project-card"
  );

  const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (supportsHover && !prefersReducedMotion) {

    tiltCards.forEach(card => {

      card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });

    });

  }


  // =====================================
  // 6. HERO MOUSE MOVEMENT
  // =====================================

  const heroVisual = document.querySelector(".hero-visual");
  const floatingCube = document.querySelector(".floating-cube");

  if (
    heroVisual &&
    floatingCube &&
    supportsHover &&
    !prefersReducedMotion
  ) {

    heroVisual.addEventListener("mousemove", event => {

      const rect = heroVisual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      floatingCube.style.animationPlayState = "paused";
      floatingCube.style.transform =
        `rotateX(${-y * 30}deg) rotateY(${x * 30}deg)`;

    });

    heroVisual.addEventListener("mouseleave", () => {
      floatingCube.style.animationPlayState = "running";
      floatingCube.style.transform = "";
    });

  }


  // =====================================
  // 7. CURRENT YEAR
  // =====================================

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =====================================
  // 8. CONSOLE MESSAGE
  // =====================================

  console.log(
    "✨ M. Rajini's 3D Portfolio Loaded Successfully!"
  );

});
