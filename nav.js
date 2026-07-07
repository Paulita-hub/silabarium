(function () {
  const siteNav = document.querySelector(".site-nav");
  const musica = document.getElementById("musica");
  if (!siteNav || !musica) return;

  function getPageTop(element) {
    return element.getBoundingClientRect().top + window.scrollY;
  }

  function update() {
    const scrollY = window.scrollY;
    const musicaTop = getPageTop(musica);
    const inHero = scrollY < musicaTop - 1;
    const inReveal = scrollY >= musicaTop - 1;

    siteNav.classList.toggle("is-hero", inHero);
    siteNav.classList.toggle("is-reveal", inReveal);
    siteNav.classList.toggle("is-scrolled", scrollY > 20);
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
