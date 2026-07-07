(function () {
  const stage = document.querySelector(".bio-stage");
  const shows = document.querySelector(".shows");
  const showsHeading = document.getElementById("shows-heading");
  const photo = document.querySelector(".bio-stage__photo");
  const footer = document.querySelector(".site-footer");
  const img = document.getElementById("bio-photo");
  if (!stage || !shows || !photo || !img) return;

  const mobileQuery = window.matchMedia("(max-width: 768px)");
  let active = false;

  function isMobile() {
    return mobileQuery.matches;
  }

  function warmBioImage() {
    if (!isMobile() || typeof img.decode !== "function") return;

    if (img.complete && img.naturalWidth > 0) {
      img.decode().catch(function () {});
      return;
    }

    img.addEventListener(
      "load",
      function () {
        img.decode().catch(function () {});
      },
      { once: true }
    );
  }

  function setVisible(nextActive) {
    active = nextActive;
    photo.classList.toggle("is-visible", active);
    photo.setAttribute("aria-hidden", active ? "false" : "true");
  }

  function hasReachedFooter(viewportHeight) {
    if (!footer) return false;
    return footer.getBoundingClientRect().top <= viewportHeight;
  }

  function updateMobile() {
    const showsRect = shows.getBoundingClientRect();
    const headingRect = (showsHeading || shows).getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const middleLine = viewportHeight * 0.5;

    const showsTitleAtMiddle = headingRect.top <= middleLine;
    const showsStillBelow = showsRect.top > viewportHeight;

    setVisible(showsTitleAtMiddle && !showsStillBelow);
  }

  function updateDesktop() {
    if (isMobile()) return;

    const scrollY = window.scrollY;
    const stageTop = stage.getBoundingClientRect().top + scrollY;
    const showsTop = shows.getBoundingClientRect().top + scrollY;
    const reachedFooter = hasReachedFooter(window.innerHeight);

    if (!active) {
      const shouldActivate = scrollY + window.innerHeight * 0.75 >= showsTop;
      if (shouldActivate) setVisible(true);
    }

    if (
      active &&
      (scrollY < stageTop - window.innerHeight * 0.25 || reachedFooter)
    ) {
      setVisible(false);
    }
  }

  function update() {
    if (isMobile()) {
      updateMobile();
      return;
    }
    updateDesktop();
  }

  warmBioImage();

  window.addEventListener("scroll", update, { passive: true });
  mobileQuery.addEventListener("change", function () {
    setVisible(false);
    warmBioImage();
    update();
  });
  window.addEventListener("resize", update);
  update();
})();
