/* =========================================================
   AKAASH KARVANNAN — PORTFOLIO
   Main behavior: nav, smooth scroll, modal, theme toggle
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Render project cards ---------- */
  renderProjectCards();

  /* ---------- Init entrance animations ---------- */
  PortfolioAnimations.initReveal();
  PortfolioAnimations.initCounters();
  PortfolioAnimations.initMagnetic();
  PortfolioAnimations.initCursor();
  PortfolioAnimations.initHeroParallax();

  requestAnimationFrame(() => document.body.classList.add("loaded"));

  /* ---------- Nav scrolled state + scrollspy ---------- */
  const siteNav = document.getElementById("siteNav");
  const navLinks = document.querySelectorAll(".nav-links a[data-scroll-target]");
  const sections = ["about", "work", "skills", "contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function onScroll(){
    if (window.scrollY > 40) siteNav.classList.add("scrolled");
    else siteNav.classList.remove("scrolled");

    // scroll progress bar
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const height = doc.scrollHeight - doc.clientHeight;
    const progress = height > 0 ? (scrollTop / height) * 100 : 0;
    const bar = document.getElementById("scrollProgressBar");
    if (bar) bar.style.width = progress + "%";

    // back to top visibility
    const backToTop = document.getElementById("backToTop");
    if (backToTop){
      if (scrollTop > 700) backToTop.classList.add("show");
      else backToTop.classList.remove("show");
    }

    // scrollspy
    let current = null;
    const offset = 140;
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top - offset <= 0 && rect.bottom - offset > 0) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle("active", a.dataset.scrollTarget === current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Smooth scroll for data-scroll-target ---------- */
  function scrollToSection(id){
    const target = document.getElementById(id);
    if (!target) return;
    const navH = document.getElementById("siteNav").offsetHeight;
    const top = target.getBoundingClientRect().top + window.pageYOffset - (navH - 8);
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  function prefersReducedMotion(){
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  document.querySelectorAll("[data-scroll-target]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const id = el.dataset.scrollTarget;
      closeMobileNav();
      scrollToSection(id);
    });
  });

  const scrollCue = document.getElementById("scrollCue");
  if (scrollCue) scrollCue.addEventListener("click", () => scrollToSection("about"));

  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  function closeMobileNav(){ document.body.classList.remove("nav-open"); navToggle && navToggle.setAttribute("aria-expanded", "false"); }
  function openMobileNav(){ document.body.classList.add("nav-open"); navToggle && navToggle.setAttribute("aria-expanded", "true"); }
  if (navToggle){
    navToggle.addEventListener("click", () => {
      document.body.classList.contains("nav-open") ? closeMobileNav() : openMobileNav();
    });
  }

  /* ---------- Site-wide theme toggle (persisted) ---------- */
  const root = document.documentElement;
  const siteThemeToggle = document.getElementById("siteThemeToggle");
  const savedTheme = localStorage.getItem("ak-theme");
  if (savedTheme === "dark") root.classList.add("dark");

  siteThemeToggle && siteThemeToggle.addEventListener("click", () => {
    root.classList.toggle("dark");
    localStorage.setItem("ak-theme", root.classList.contains("dark") ? "dark" : "light");
  });

  /* =========================================================
     PROJECT MODAL
     ========================================================= */
  const modal = document.getElementById("projectModal");
  const modalScroll = document.getElementById("modalScroll");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  let lastFocusedEl = null;

  function openProject(id){
    const index = getProjectIndex(id);
    if (index === -1) return;
    const project = PROJECTS[index];

    lastFocusedEl = document.activeElement;
    modalContent.innerHTML = renderModal(project, index);
    modalScroll.scrollTop = 0;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    // re-init reveal for freshly injected modal blocks
    PortfolioAnimations.initReveal(modalContent);
    PortfolioAnimations.initMagnetic();

    history.replaceState(null, "", `#project-${id}`);
    modalClose && modalClose.focus();
  }

  function closeProject(){
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
    modalContent.querySelectorAll("video").forEach(v => v.pause());
    history.replaceState(null, "", window.location.pathname + window.location.search);
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  // Open on project card click / keyboard
  document.getElementById("projectList").addEventListener("click", (e) => {
    const card = e.target.closest("[data-project]");
    if (card) openProject(card.dataset.project);
  });
  document.getElementById("projectList").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-project]")){
      e.preventDefault();
      openProject(e.target.closest("[data-project]").dataset.project);
    }
  });

  // Close button
  modalClose && modalClose.addEventListener("click", closeProject);

  // ESC to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeProject();
  });

  // Delegate: prev/next project nav + "Let's Collaborate" CTA inside modal content
  modalContent.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-open-project]");
    if (navBtn){
      openProject(navBtn.dataset.openProject);
      return;
    }
    const collaborateBtn = e.target.closest("[data-collaborate]");
    if (collaborateBtn){
      closeProject();
      // wait for modal close transition before scrolling for a smoother handoff
      setTimeout(() => scrollToSection("contact"), 260);
    }
  });

  /* Deep-link support: /#project-<id> opens directly on load */
  if (window.location.hash.startsWith("#project-")){
    const id = window.location.hash.replace("#project-", "");
    if (getProjectIndex(id) !== -1) openProject(id);
  }
});
