(() => {
  const root = document.documentElement;
  const intro = document.getElementById("opening-intro");
  if (!root.classList.contains("opening-intro-pending") || !intro) return;

  const canvas = document.getElementById("opening-particles");
  const context = canvas.getContext("2d");
  if (!context) {
    root.classList.remove("opening-intro-pending");
    return;
  }

  const skipButton = document.getElementById("opening-skip");
  const mainContent = document.getElementById("main");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileViewport = window.matchMedia("(max-width: 700px)");
  const protectedRegions = [...document.querySelectorAll(".skip-link, .site-header, #main, .site-footer")];
  const originalRegionState = protectedRegions.map(region => ({
    region,
    inert: region.inert,
    ariaHidden: region.getAttribute("aria-hidden")
  }));
  let mobile = mobileViewport.matches;
  let particleCount = mobile ? 32 : 88;
  const animationDuration = 4000;
  const dissolveDuration = 500;
  const introStart = performance.now();
  const symbolPaths = [...intro.querySelectorAll(".opening-symbol-path")];
  let particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animationFrame = 0;
  let dissolveTimer = 0;
  let closeTimer = 0;
  let closing = false;

  function getTargetPoints() {
    const totalLength = symbolPaths.reduce((sum, path) => sum + path.getTotalLength(), 0);
    const symbolWidth = Math.min(mobile ? 220 : 280, canvasWidth * (mobile ? 0.48 : 0.26), canvasHeight * 0.35);

    return Array.from({ length: particleCount }, (_, index) => {
      let distance = ((index + 0.5) / particleCount) * totalLength;
      let path = symbolPaths[0];
      for (const candidate of symbolPaths) {
        const pathLength = candidate.getTotalLength();
        if (distance <= pathLength) {
          path = candidate;
          break;
        }
        distance -= pathLength;
      }

      const point = path.getPointAtLength(distance);
      return {
        x: canvasWidth / 2 + (point.x / 56 - 0.5) * symbolWidth,
        y: canvasHeight * 0.42 + (point.y / 50 - 0.5) * symbolWidth * (50 / 56)
      };
    });
  }

  function resizeCanvas() {
    const nowMobile = mobileViewport.matches;
    if (nowMobile !== mobile) {
      mobile = nowMobile;
      particleCount = mobile ? 32 : 88;
      particles = [];
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = Math.round(canvasWidth * pixelRatio);
    canvas.height = Math.round(canvasHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const targets = getTargetPoints();
    if (particles.length === 0) {
      particles = targets.map(target => ({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        targetX: target.x,
        targetY: target.y,
        radius: Math.random() * (mobile ? 1.4 : 1.8) + 1,
        phase: Math.random() * Math.PI * 2
      }));
      return;
    }

    particles.forEach((particle, index) => {
      particle.targetX = targets[index].x;
      particle.targetY = targets[index].y;
    });
  }

  function drawParticles(now) {
    const elapsed = now - introStart;
    const gatherProgress = Math.min(1, elapsed / 2000);
    const easedProgress = gatherProgress * gatherProgress * (3 - 2 * gatherProgress);
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    context.fillStyle = "#D4FF3A";
    context.shadowColor = "#D4FF3A";
    context.shadowBlur = mobile ? 0 : 12;

    particles.forEach(particle => {
      const drift = (1 - easedProgress) * 5;
      const x = particle.x + (particle.targetX - particle.x) * easedProgress
        + Math.sin(now * 0.002 + particle.phase) * drift;
      const y = particle.y + (particle.targetY - particle.y) * easedProgress
        + Math.cos(now * 0.002 + particle.phase) * drift;
      const pulse = 0.82 + Math.sin(now * 0.004 + particle.phase) * 0.18;

      context.globalAlpha = 0.62 + easedProgress * 0.38;
      context.beginPath();
      context.arc(x, y, particle.radius * pulse, 0, Math.PI * 2);
      context.fill();
    });

    context.globalAlpha = 1;
    context.shadowBlur = 0;
    if (!closing) animationFrame = window.requestAnimationFrame(drawParticles);
  }

  function restorePage() {
    window.removeEventListener("resize", resizeCanvas);
    document.removeEventListener("keydown", handleKeydown);
    motionPreference.removeEventListener("change", handleMotionPreference);
    intro.setAttribute("aria-hidden", "true");
    document.body.classList.remove("opening-intro-playing");
    root.classList.remove("opening-intro-pending");
    originalRegionState.forEach(({ region, inert, ariaHidden }) => {
      region.inert = inert;
      if (ariaHidden === null) region.removeAttribute("aria-hidden");
      else region.setAttribute("aria-hidden", ariaHidden);
    });
    intro.remove();
    mainContent.focus({ preventScroll: true });
  }

  function closeIntro(skip = false) {
    if (closing) return;
    closing = true;
    window.clearTimeout(dissolveTimer);
    window.cancelAnimationFrame(animationFrame);
    intro.classList.add("is-leaving");
    if (skip) intro.classList.add("skip-requested");
    closeTimer = window.setTimeout(restorePage, skip ? 260 : dissolveDuration);
  }

  function handleKeydown(event) {
    if (event.key === "Escape" && !closing) closeIntro(true);
  }

  function handleMotionPreference(event) {
    if (event.matches) closeIntro(true);
  }

  function handlePageHide() {
    window.clearTimeout(closeTimer);
    window.cancelAnimationFrame(animationFrame);
    if (!closing) restorePage();
  }

  protectedRegions.forEach(region => {
    region.inert = true;
    region.setAttribute("aria-hidden", "true");
  });
  intro.setAttribute("aria-hidden", "false");
  intro.classList.add("is-running");
  document.body.classList.add("opening-intro-playing");
  resizeCanvas();
  animationFrame = window.requestAnimationFrame(drawParticles);
  dissolveTimer = window.setTimeout(() => closeIntro(), animationDuration - dissolveDuration);
  skipButton.addEventListener("click", () => closeIntro(true));
  document.addEventListener("keydown", handleKeydown);
  window.addEventListener("resize", resizeCanvas);
  motionPreference.addEventListener("change", handleMotionPreference);
  skipButton.focus({ preventScroll: true });

  window.addEventListener("pagehide", handlePageHide, { once: true });
})();
