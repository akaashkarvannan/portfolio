/* =========================================================
   AKAASH KARVANNAN — PORTFOLIO
   Scroll reveals, counters, magnetic buttons, custom cursor
   ========================================================= */

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  function initReveal(root = document){
    const targets = root.querySelectorAll(".reveal-up:not(.in-view), .stagger-item:not(.in-view), .modal-block:not(.in-view)");
    if (!targets.length) return;

    if (prefersReduced){
      targets.forEach(t => t.classList.add("in-view"));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting){
          const el = entry.target;
          const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : (el.classList.contains("stagger-item") ? Math.min(i * 60, 400) : 0);
          el.style.setProperty("--reveal-delay", delay + "ms");
          el.classList.add("in-view");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    targets.forEach(t => io.observe(t));
  }

  /* ---------- Animated counters ---------- */
  function initCounters(){
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseFloat(el.dataset.counter);
      if (prefersReduced){ el.textContent = target; return; }
      const dur = 1400;
      const start = performance.now();
      function tick(now){
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    counters.forEach(c => io.observe(c));
  }

  /* ---------- Magnetic buttons ---------- */
  function initMagnetic(){
    if (prefersReduced || window.matchMedia("(hover: none)").matches) return;
    const els = document.querySelectorAll(".magnetic");
    els.forEach(el => {
      let bounds;
      el.addEventListener("mouseenter", () => { bounds = el.getBoundingClientRect(); });
      el.addEventListener("mousemove", (e) => {
        if (!bounds) bounds = el.getBoundingClientRect();
        const relX = e.clientX - bounds.left - bounds.width / 2;
        const relY = e.clientY - bounds.top - bounds.height / 2;
        el.style.transform = `translate(${relX * 0.22}px, ${relY * 0.32}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0,0)";
      });
    });
  }

  /* ---------- Custom cursor ---------- */
  function initCursor(){
    if (window.matchMedia("(hover: none)").matches || prefersReduced) return;
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    document.body.classList.add("cursor-active");

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px"; dot.style.top = my + "px";
    });

    function loop(){
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + "px"; ring.style.top = ry + "px";
      requestAnimationFrame(loop);
    }
    loop();

    const hoverables = "a, button, .project-card, .magnetic, [role='button']";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverables)) ring.classList.add("hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hoverables)) ring.classList.remove("hover");
    });
  }

  /* ---------- Hero portrait parallax on pointer move ---------- */
  function initHeroParallax(){
    if (prefersReduced || window.matchMedia("(hover: none)").matches) return;
    const stack = document.getElementById("heroStack");
    if (!stack) return;
    const portrait = stack.querySelector(".hero-portrait");
    if (!portrait) return;

    stack.addEventListener("mousemove", (e) => {
      const b = stack.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width - 0.5;
      const py = (e.clientY - b.top) / b.height - 0.5;
      portrait.style.transform = `translate(${px * 14}px, ${py * 14}px)`;
    });
    stack.addEventListener("mouseleave", () => {
      portrait.style.transform = "";
    });
  }

  window.PortfolioAnimations = { initReveal, initCounters, initMagnetic, initCursor, initHeroParallax };
})();
