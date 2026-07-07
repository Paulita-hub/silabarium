(function () {
  const root = document.documentElement;
  const mobileQuery = window.matchMedia("(max-width: 768px)");

  function setHeroHeight() {
    if (!mobileQuery.matches) {
      root.classList.remove("js-hero-fixed");
      root.style.removeProperty("--hero-vh");
      return;
    }

    // innerHeight = altura real visible en iOS (sin barra de URL)
    root.style.setProperty("--hero-vh", window.innerHeight + "px");
    root.classList.add("js-hero-fixed");
  }

  window.addEventListener("resize", setHeroHeight);
  window.addEventListener("orientationchange", setHeroHeight);

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", setHeroHeight);
  }

  mobileQuery.addEventListener("change", setHeroHeight);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setHeroHeight);
  } else {
    setHeroHeight();
  }

  window.addEventListener("load", setHeroHeight);
})();
