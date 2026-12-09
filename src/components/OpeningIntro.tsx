"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  radius: number;
  phase: number;
}

interface RegionSnapshot {
  region: HTMLElement;
  inert: boolean;
  ariaHidden: string | null;
}

export function OpeningIntro() {
  const [removed, setRemoved] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const intro = introRef.current;
    const canvas = canvasRef.current;
    const skipButton = skipButtonRef.current;

    if (
      !root.classList.contains("opening-intro-pending") ||
      !intro ||
      !canvas ||
      !skipButton
    ) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      root.classList.remove("opening-intro-pending");
      setRemoved(true);
      return;
    }

    const mainContent = document.getElementById("main");
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const mobileViewport = window.matchMedia("(max-width: 700px)");
    const protectedRegions = [
      ...document.querySelectorAll<HTMLElement>(
        ".skip-link, .site-header, #main, .site-footer"
      ),
    ];
    const originalRegionState: RegionSnapshot[] = protectedRegions.map(
      (region) => ({
        region,
        inert: region.inert,
        ariaHidden: region.getAttribute("aria-hidden"),
      })
    );

    let mobile = mobileViewport.matches;
    let particleCount = mobile ? 32 : 88;
    const animationDuration = 4000;
    const dissolveDuration = 500;
    const introStart = performance.now();
    const symbolPaths = [
      ...intro.querySelectorAll<SVGGeometryElement>(".opening-symbol-path"),
    ];
    let particles: Particle[] = [];
    let canvasWidth = 0;
    let canvasHeight = 0;
    let animationFrame = 0;
    let dissolveTimer = 0;
    let closeTimer = 0;
    let closing = false;
    let cleanedUp = false;

    function getTargetPoints() {
      const totalLength = symbolPaths.reduce(
        (sum, path) => sum + path.getTotalLength(),
        0
      );
      const symbolWidth = Math.min(
        mobile ? 220 : 280,
        canvasWidth * (mobile ? 0.48 : 0.26),
        canvasHeight * 0.35
      );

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
          y:
            canvasHeight * 0.42 +
            (point.y / 50 - 0.5) * symbolWidth * (50 / 56),
        };
      });
    }

    function resizeCanvas() {
      if (!canvas || !context) return;
      const nowMobile = mobileViewport.matches;
      if (nowMobile !== mobile) {
        mobile = nowMobile;
        particleCount = mobile ? 32 : 88;
        particles = [];
      }

      const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        mobile ? 1.5 : 2
      );
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = Math.round(canvasWidth * pixelRatio);
      canvas.height = Math.round(canvasHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const targets = getTargetPoints();
      if (particles.length === 0) {
        particles = targets.map((target) => ({
          x: Math.random() * canvasWidth,
          y: Math.random() * canvasHeight,
          targetX: target.x,
          targetY: target.y,
          radius: Math.random() * (mobile ? 1.4 : 1.8) + 1,
          phase: Math.random() * Math.PI * 2,
        }));
        return;
      }

      particles.forEach((particle, index) => {
        particle.targetX = targets[index].x;
        particle.targetY = targets[index].y;
      });
    }

    function drawParticles(now: number) {
      if (!context) return;
      const elapsed = now - introStart;
      const gatherProgress = Math.min(1, elapsed / 2000);
      const easedProgress =
        gatherProgress * gatherProgress * (3 - 2 * gatherProgress);
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.fillStyle = "#D4FF3A";
      context.shadowColor = "#D4FF3A";
      context.shadowBlur = mobile ? 0 : 12;

      particles.forEach((particle) => {
        const drift = (1 - easedProgress) * 5;
        const x =
          particle.x +
          (particle.targetX - particle.x) * easedProgress +
          Math.sin(now * 0.002 + particle.phase) * drift;
        const y =
          particle.y +
          (particle.targetY - particle.y) * easedProgress +
          Math.cos(now * 0.002 + particle.phase) * drift;
        const pulse = 0.82 + Math.sin(now * 0.004 + particle.phase) * 0.18;

        context.globalAlpha = 0.62 + easedProgress * 0.38;
        context.beginPath();
        context.arc(x, y, particle.radius * pulse, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;
      context.shadowBlur = 0;
      if (!closing && !cleanedUp) {
        animationFrame = window.requestAnimationFrame(drawParticles);
      }
    }

    function restoreRegionsAndBody() {
      document.body.classList.remove("opening-intro-playing");
      originalRegionState.forEach(({ region, inert, ariaHidden }) => {
        region.inert = inert;
        if (ariaHidden === null) region.removeAttribute("aria-hidden");
        else region.setAttribute("aria-hidden", ariaHidden);
      });
    }

    function detachListeners() {
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("keydown", handleKeydown);
      motionPreference.removeEventListener("change", handleMotionPreference);
      window.removeEventListener("pagehide", handlePageHide);
      skipButton?.removeEventListener("click", handleSkipClick);
    }

    function restorePage(focusMain = true) {
      detachListeners();
      intro?.setAttribute("aria-hidden", "true");
      intro?.classList.remove("is-running", "is-leaving", "skip-requested");
      restoreRegionsAndBody();
      root.classList.remove("opening-intro-pending");
      if (!cleanedUp) {
        setRemoved(true);
        if (focusMain) mainContent?.focus({ preventScroll: true });
      }
    }

    function closeIntro(skip = false) {
      if (closing || cleanedUp) return;
      closing = true;
      window.clearTimeout(dissolveTimer);
      window.cancelAnimationFrame(animationFrame);
      intro?.classList.add("is-leaving");
      if (skip) intro?.classList.add("skip-requested");
      closeTimer = window.setTimeout(
        () => restorePage(true),
        skip ? 260 : dissolveDuration
      );
    }

    function handleSkipClick() {
      closeIntro(true);
    }

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "Escape" && !closing) closeIntro(true);
    }

    function handleMotionPreference(event: MediaQueryListEvent) {
      if (event.matches) closeIntro(true);
    }

    function handlePageHide() {
      window.clearTimeout(closeTimer);
      window.cancelAnimationFrame(animationFrame);
      if (!closing) restorePage(false);
    }

    protectedRegions.forEach((region) => {
      region.inert = true;
      region.setAttribute("aria-hidden", "true");
    });
    intro.setAttribute("aria-hidden", "false");
    intro.classList.add("is-running");
    document.body.classList.add("opening-intro-playing");
    resizeCanvas();
    animationFrame = window.requestAnimationFrame(drawParticles);
    dissolveTimer = window.setTimeout(
      () => closeIntro(),
      animationDuration - dissolveDuration
    );
    skipButton.addEventListener("click", handleSkipClick);
    document.addEventListener("keydown", handleKeydown);
    window.addEventListener("resize", resizeCanvas);
    motionPreference.addEventListener("change", handleMotionPreference);
    skipButton.focus({ preventScroll: true });
    window.addEventListener("pagehide", handlePageHide, { once: true });

    return () => {
      cleanedUp = true;
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(closeTimer);
      window.cancelAnimationFrame(animationFrame);
      detachListeners();
      intro.setAttribute("aria-hidden", "true");
      intro.classList.remove("is-running", "is-leaving", "skip-requested");
      restoreRegionsAndBody();
    };
  }, []);

  if (removed) return null;

  return (
    <div
      ref={introRef}
      className="opening-intro"
      id="opening-intro"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="opening-particles"
        id="opening-particles"
        aria-hidden="true"
      />
      <svg
        className="opening-symbol-source"
        viewBox="0 0 56 50"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="opening-symbol-path"
          d="M27 7C20 2 9 3 5 10 1 17 7 20 17 22c11 2 14 7 9 14-5 8-17 9-24 3"
        />
        <path
          className="opening-symbol-path"
          d="M34 8 53 42M53 8 34 42"
        />
      </svg>
      <div className="opening-copy">
        <p className="opening-wordmark" id="opening-title">
          SKYVEX &apos;26
        </p>
        <p className="opening-descriptor">National Startup Hackathon</p>
      </div>
      <button
        ref={skipButtonRef}
        className="opening-skip"
        id="opening-skip"
        type="button"
      >
        Skip Intro <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
