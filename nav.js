(function () {
  const siteNav = document.querySelector(".site-nav");
  const musica = document.getElementById("musica");
  if (!siteNav || !musica) return;

  const HIDE_DELAY_MS = 2000;
  let hideTimer = null;

  function getPageTop(element) {
    return element.getBoundingClientRect().top + window.scrollY;
  }

  function clearHideTimer() {
    if (hideTimer !== null) {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    }
  }

  function isNavInteractive() {
    return (
      siteNav.matches(":hover") ||
      siteNav.contains(document.activeElement)
    );
  }

  function hideNav() {
    if (isNavInteractive()) {
      scheduleHide();
      return;
    }
    siteNav.classList.remove("is-temp-visible");
  }

  function scheduleHide() {
    clearHideTimer();
    hideTimer = window.setTimeout(hideNav, HIDE_DELAY_MS);
  }

  function showNavTemporarily() {
    siteNav.classList.add("is-temp-visible");
    scheduleHide();
  }

  function update() {
    const scrollY = window.scrollY;
    const musicaTop = getPageTop(musica);
    const inHero = scrollY < musicaTop - 1;
    const inReveal = scrollY >= musicaTop - 1;
    const atTop = scrollY <= 20;

    siteNav.classList.toggle("is-hero", inHero);
    siteNav.classList.toggle("is-reveal", inReveal);
    siteNav.classList.toggle("is-scrolled", scrollY > 20);

    if (inHero && atTop) {
      // Arriba del todo: nav siempre visible
      clearHideTimer();
      siteNav.classList.remove("is-temp-visible");
      return;
    }

    // Al scrollear: mostrar y ocultar a los 2s
    showNavTemporarily();
  }

  function scrollToTarget(target) {
    const scrollTarget =
      target.id === "bio"
        ? document.getElementById("bio-heading") || target
        : target;

    scrollTarget.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(update, 500);
  }

  siteNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target);
      history.pushState(null, "", `#${id}`);
    });
  });

  siteNav.addEventListener("mouseenter", clearHideTimer);
  siteNav.addEventListener("mouseleave", () => {
    if (siteNav.classList.contains("is-reveal") || window.scrollY > 20) {
      scheduleHide();
    }
  });

  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      requestAnimationFrame(() => scrollToTarget(target));
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
