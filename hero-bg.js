(function () {
  const heroStage = document.querySelector(".hero-stage");
  const heroBackdrop = document.querySelector(".hero-backdrop");

  if (!heroStage || !heroBackdrop) return;

  function update() {
    const stageBottom = heroStage.getBoundingClientRect().bottom;
    // Mantener la imagen bajo el fade hacia Shows
    const fadeHang = window.innerHeight * 0.45;
    heroBackdrop.classList.toggle("is-ended", stageBottom <= -fadeHang);
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
