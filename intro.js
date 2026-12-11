(() => {
  const root = document.documentElement;
  const intro = document.getElementById("opening-intro");
  if (!root.classList.contains("opening-intro-pending") || !intro) return;

  const skipButton = document.getElementById("opening-skip");
  const mainContent = document.getElementById("main");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const protectedRegions = [...document.querySelectorAll(".skip-link, .site-header, #main, .site-footer")];
  const originalRegionState = protectedRegions.map(region => ({
    region,
    inert: region.inert,
    ariaHidden: region.getAttribute("aria-hidden")
  }));
  const introDuration = 4000;
  const dissolveDuration = 460;
  let closeTimer = 0;
  let closing = false;

  function restorePage() {
    window.clearTimeout(closeTimer);
    document.removeEventListener("keydown", handleKeydown);
    motionPreference.removeEventListener("change", handleMotionPreference);
    intro.setAttribute("aria-hidden", "true");
    document.body.classList.remove("opening-intro-playing");
    document.body.classList.add("intro-reveal");
    root.classList.remove("opening-intro-pending");
    originalRegionState.forEach(({ region, inert, ariaHidden }) => {
      region.inert = inert;
      if (ariaHidden === null) region.removeAttribute("aria-hidden");
      else region.setAttribute("aria-hidden", ariaHidden);
    });
    intro.remove();
    mainContent.focus({ preventScroll: true });
    window.setTimeout(() => document.body.classList.remove("intro-reveal"), 1400);
  }

  function closeIntro(skip = false) {
    if (closing) return;
    closing = true;
    intro.classList.add("is-leaving");
    if (skip) intro.classList.add("skip-requested");
    closeTimer = window.setTimeout(restorePage, skip ? 220 : dissolveDuration);
  }

  function handleKeydown(event) {
    if (event.key === "Escape" && !closing) closeIntro(true);
  }

  function handleMotionPreference(event) {
    if (event.matches) closeIntro(true);
  }

  protectedRegions.forEach(region => {
    region.inert = true;
    region.setAttribute("aria-hidden", "true");
  });
  intro.setAttribute("aria-hidden", "false");
  intro.classList.add("is-running");
  document.body.classList.add("opening-intro-playing");
  skipButton.addEventListener("click", () => closeIntro(true));
  document.addEventListener("keydown", handleKeydown);
  motionPreference.addEventListener("change", handleMotionPreference);
  skipButton.focus({ preventScroll: true });
  closeTimer = window.setTimeout(() => closeIntro(), introDuration - dissolveDuration);

  window.addEventListener("pagehide", () => {
    if (!closing) restorePage();
  }, { once: true });
})();
