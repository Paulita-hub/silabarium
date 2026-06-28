(function () {
  const stage = document.querySelector(".bio-stage");
  const shows = document.querySelector(".shows");
  const photo = document.querySelector(".bio-stage__photo");
  const glassStage = document.querySelector(".glass-stage");
  if (!stage || !shows || !photo) return;

  const img = photo.querySelector("img");
  const mobileQuery = window.matchMedia("(max-width: 768px)");
  const MOBILE_MIN_SCALE = 1;
  const MOBILE_MAX_SCALE = 1.5;
  let active = false;
  let ready = false;

  function isMobile() {
    return mobileQuery.matches;
  }

  function markReady() {
    if (ready) return;
    ready = true;
    photo.classList.add("is-ready");
  }

  function warmBioImage() {
    if (!img) return;

    const finish = () => {
      if (typeof img.decode === "function") {
        img.decode().then(markReady).catch(markReady);
      } else {
        markReady();
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      finish();
    } else {
      img.addEventListener("load", finish, { once: true });
      img.addEventListener("error", markReady, { once: true });
    }
  }

  function updateMobileScale() {
    if (!glassStage || !img || !active) return;

    const fixedTop = parseFloat(
      getComputedStyle(photo).getPropertyValue("--bio-photo-fixed-top")
    );
    const imageTop =
      Number.isFinite(fixedTop) && fixedTop > 0
        ? fixedTop
        : img.getBoundingClientRect().top;
    const imageHeight = img.offsetWidth * (819 / 1024);
    const endGlassTop = imageTop + imageHeight * 0.92;

    const startGlassTop = parseFloat(photo.dataset.scaleStartGlassTop);
    const glassTop = glassStage.getBoundingClientRect().top;
    const range = startGlassTop - endGlassTop;

    const progress =
      range <= 0 ? 1 : Math.min(1, Math.max(0, (startGlassTop - glassTop) / range));
    const scale =
      MOBILE_MIN_SCALE + (MOBILE_MAX_SCALE - MOBILE_MIN_SCALE) * progress;

    photo.style.setProperty("--bio-photo-scale", scale.toFixed(3));
  }

  function clearMobileStyles() {
    photo.style.removeProperty("--bio-photo-fixed-top");
    photo.style.removeProperty("--bio-photo-scale");
    delete photo.dataset.scaleStartGlassTop;
  }

  function update() {
    const scrollY = window.scrollY;
    const stageTop = stage.getBoundingClientRect().top + scrollY;
    const showsTop = shows.getBoundingClientRect().top + scrollY;
    const showsBottom = showsTop + shows.offsetHeight;

    if (!active) {
      const shouldActivate = isMobile()
        ? scrollY + window.innerHeight * 0.2 >= showsBottom
        : scrollY + window.innerHeight * 0.75 >= showsTop;

      if (shouldActivate) {
        active = true;
        if (isMobile()) {
          const rect = photo.getBoundingClientRect();
          const top = Math.max(0, rect.top + rect.height * 0.5);
          photo.style.setProperty("--bio-photo-fixed-top", `${top}px`);
          if (glassStage) {
            photo.dataset.scaleStartGlassTop = String(
              glassStage.getBoundingClientRect().top
            );
          }
          photo.style.setProperty("--bio-photo-scale", String(MOBILE_MIN_SCALE));
        }
      }
    }

    if (active && scrollY < stageTop - window.innerHeight * 0.25) {
      active = false;
      clearMobileStyles();
    }

    photo.classList.toggle("is-visible", active);

    if (active && isMobile()) {
      updateMobileScale();
    }
  }

  if (isMobile() && img) {
    warmBioImage();
  }

  window.addEventListener("scroll", update, { passive: true });
  mobileQuery.addEventListener("change", () => {
    active = false;
    ready = false;
    photo.classList.remove("is-ready");
    clearMobileStyles();
    if (isMobile() && img) {
      warmBioImage();
    } else {
      ready = true;
      photo.classList.add("is-ready");
    }
    update();
  });
  window.addEventListener("resize", update);
  update();
})();
