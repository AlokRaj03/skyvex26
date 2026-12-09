"use client";

import { useEffect, useRef, useState } from "react";
import { AstronautFigure } from "@/components/AstronautFigure";

interface RegionSnapshot {
  region: HTMLElement;
  inert: boolean;
  ariaHidden: string | null;
}

export function OpeningIntro() {
  const [removed, setRemoved] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const intro = introRef.current;
    const skipButton = skipButtonRef.current;

    if (
      !root.classList.contains("opening-intro-pending") ||
      !intro ||
      !skipButton
    ) {
      return;
    }

    const mainContent = document.getElementById("main");
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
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

    const autoCloseDelay = 2500;
    const dissolveDuration = 450;
    let dissolveTimer = 0;
    let closeTimer = 0;
    let closing = false;
    let cleanedUp = false;

    function restoreRegionsAndBody() {
      document.body.classList.remove("opening-intro-playing");
      originalRegionState.forEach(({ region, inert, ariaHidden }) => {
        region.inert = inert;
        if (ariaHidden === null) region.removeAttribute("aria-hidden");
        else region.setAttribute("aria-hidden", ariaHidden);
      });
    }

    function detachListeners() {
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
      intro?.classList.add("is-leaving");
      if (skip) intro?.classList.add("skip-requested");
      closeTimer = window.setTimeout(
        () => restorePage(true),
        skip ? 240 : dissolveDuration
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
      if (!closing) restorePage(false);
    }

    if (motionPreference.matches) {
      restorePage(false);
      return;
    }

    protectedRegions.forEach((region) => {
      region.inert = true;
      region.setAttribute("aria-hidden", "true");
    });

    intro.setAttribute("aria-hidden", "false");
    intro.classList.add("is-running");
    document.body.classList.add("opening-intro-playing");
    dissolveTimer = window.setTimeout(() => closeIntro(false), autoCloseDelay);

    skipButton.addEventListener("click", handleSkipClick);
    document.addEventListener("keydown", handleKeydown);
    motionPreference.addEventListener("change", handleMotionPreference);
    skipButton.focus({ preventScroll: true });
    window.addEventListener("pagehide", handlePageHide, { once: true });

    return () => {
      cleanedUp = true;
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(closeTimer);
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
      <div className="opening-intro-frame">
        <p className="opening-intro-kicker">SKYVEX &rsquo;26 / MISSION INTRO</p>

        <div className="opening-copy">
          <div className="opening-reveal-mask">
            <p className="opening-wordmark" id="opening-title">
              SKYVEX &rsquo;26
            </p>
          </div>
          <div className="opening-reveal-mask">
            <p className="opening-descriptor">National Startup Hackathon</p>
          </div>
        </div>

        <div className="opening-stage-preview" aria-hidden="true">
          <img
            className="earth-horizon-img"
            src="/figma/be594.svg"
            alt=""
          />
          <div className="opening-stage-astro">
            <AstronautFigure />
          </div>
        </div>

        <div className="opening-intro-controls">
          <button
            ref={skipButtonRef}
            className="opening-skip"
            id="opening-skip"
            type="button"
          >
            Skip intro <span aria-hidden="true">&#8594;</span>
          </button>
        </div>
      </div>
    </div>
  );
}
