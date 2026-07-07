(function () {
  const heroStage = document.querySelector(".hero-stage");
  const mobileQuery = window.matchMedia("(max-width: 768px)");

  if (!heroStage) return;

  function update() {
    if (mobileQuery.matches) {
      heroStage.classList.remove("is-bg-ended");
      return;
    }

    const stageBottom = heroStage.getBoundingClientRect().bottom;
    heroStage.classList.toggle("is-bg-ended", stageBottom <= 0);
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  mobileQuery.addEventListener("change", update);
  update();
})();
