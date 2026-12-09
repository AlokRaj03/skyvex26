"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

interface LocomotiveScrollLike {
  start: () => void;
  stop: () => void;
  resize: () => void;
  destroy: () => void;
  scrollTo: (
    target: number | string | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      easing?: (t: number) => number;
      immediate?: boolean;
    }
  ) => void;
}

const LIQUID_EASE = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function SmoothScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0);

    let locomotive: LocomotiveScrollLike | null = null;
    let isDisposed = false;
    let journeyInitialized = false;
    let resizeDebounce = 0;

    const tickerMap = new Map<() => void, () => void>();
    const mainElement = document.getElementById("main");
    const gsapCtx = gsap.context(() => {}, mainElement ?? undefined);
    let scrollMm: gsap.MatchMedia | null = null;

    let bodyObserver: MutationObserver | null = null;
    let htmlObserver: MutationObserver | null = null;
    let contentResizeObserver: ResizeObserver | null = null;

    function isIntroActive() {
      return (
        document.body.classList.contains("opening-intro-playing") ||
        document.documentElement.classList.contains("opening-intro-pending")
      );
    }

    function syncScrollLock() {
      if (!locomotive) return;
      const locked =
        isIntroActive() ||
        document.body.classList.contains("menu-open") ||
        Boolean(document.querySelector("dialog[open]"));

      if (locked) {
        locomotive.stop();
      } else {
        locomotive.start();
        if (!journeyInitialized) {
          setupScrollJourney();
        }
        ScrollTrigger.refresh();
      }
    }

    function handleAnchorClick(event: MouseEvent) {
      if (!locomotive) return;
      const targetEl = event.target as HTMLElement | null;
      const anchor = targetEl?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      let hash = "";
      if (rawHref.startsWith("#")) {
        hash = rawHref;
      } else if (rawHref.startsWith("/#") && window.location.pathname === "/") {
        hash = rawHref.slice(1);
      } else {
        return;
      }

      if (hash.length <= 1) return;

      if (hash === "#top") {
        event.preventDefault();
        locomotive.scrollTo(0, {
          duration: 1.35,
          easing: LIQUID_EASE,
        });
        return;
      }

      const section = document.querySelector<HTMLElement>(hash);
      if (!section) return;

      event.preventDefault();
      locomotive.scrollTo(section, {
        offset: -80,
        duration: 1.35,
        easing: LIQUID_EASE,
      });
    }

    function setupScrollJourney() {
      if (journeyInitialized || isDisposed) return;
      journeyInitialized = true;
      if (pathname !== "/") return;

      // MatchMedia isolates pinned desktop departure cleanly from narrow mobile viewports.
      scrollMm = gsap.matchMedia();

      scrollMm.add("(min-width: 901px)", () => {
        const heroSection = document.querySelector<HTMLElement>(
          ".hero-cosmic-stage"
        );
        if (heroSection) {
          const heroDeparture = gsap.timeline({
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "+=68%",
              pin: true,
              scrub: 1.05,
              anticipatePin: 1,
            },
          });

          heroDeparture
            .to(
              ".hero-hud-container",
              { y: -72, opacity: 0.12, ease: "none" },
              0
            )
            .to(
              ".hero-earth-layer",
              { scale: 1.18, xPercent: 4, yPercent: 8, ease: "none" },
              0
            )
            .to(
              ".hero-astronaut-layer",
              {
                scale: 1.26,
                yPercent: -10,
                xPercent: -3,
                rotate: 2.5,
                ease: "none",
              },
              0
            )
            .to(
              ".hero-satellite-layer",
              { xPercent: 18, yPercent: -14, scale: 0.88, ease: "none" },
              0
            )
            .to(
              ".hero-orbital-trail",
              { scale: 1.08, opacity: 0.3, ease: "none" },
              0
            );
        }
      });

      scrollMm.add("(max-width: 900px)", () => {
        const heroSection = document.querySelector<HTMLElement>(
          ".hero-cosmic-stage"
        );
        if (heroSection) {
          gsap.to(".hero-earth-layer", {
            scale: 1.12,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          });
          gsap.to(".hero-astronaut-layer", {
            scale: 1.14,
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: heroSection,
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          });
        }
      });

      gsapCtx.add(() => {
        // Scrub orbital rings across 01 / About stages while travelling past them
        const aboutGrid = document.querySelector<HTMLElement>(".stage-grid");
        if (aboutGrid) {
          gsap.fromTo(
            ".stage-card .planet-ring-wrap",
            { rotate: -12 },
            {
              rotate: 14,
              ease: "none",
              scrollTrigger: {
                trigger: aboutGrid,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        }

        // Scrub dotted rocket trajectory across 04 / Launch Window timeline
        const trajectory = document.querySelector<HTMLElement>(
          ".trajectory-wrap"
        );
        if (trajectory) {
          gsap.fromTo(
            trajectory,
            { clipPath: "inset(0 68% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              ease: "none",
              scrollTrigger: {
                trigger: trajectory,
                start: "top 86%",
                end: "top 34%",
                scrub: 0.9,
              },
            }
          );
        }

        // Scrub lunar horizon climb into 08 / Lunar Payload
        const prizesSection = document.querySelector<HTMLElement>("#prizes");
        if (prizesSection) {
          gsap.fromTo(
            ".lunar-backdrop",
            { y: 72, scale: 1.08 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: prizesSection,
                start: "top 95%",
                end: "center center",
                scrub: 1,
              },
            }
          );
        }

        // Scrub final lift-off rocket ignition inside Deep Space launch window
        const deepSpace = document.querySelector<HTMLElement>(
          ".deep-space-window"
        );
        if (deepSpace) {
          const launchTl = gsap.timeline({
            scrollTrigger: {
              trigger: deepSpace,
              start: "top 90%",
              end: "bottom 20%",
              scrub: 0.95,
            },
          });
          launchTl
            .fromTo(
              ".final-rocket-group",
              { y: 54 },
              { y: -34, ease: "none" },
              0
            )
            .fromTo(
              ".final-rocket-exhaust",
              { scaleY: 0.45, transformOrigin: "50% 0%" },
              { scaleY: 1.35, ease: "none" },
              0
            );
        }

        // Staggered section & grid reveals
        const headingGroups = gsap.utils.toArray<HTMLElement>(
          "#main > section:not(.hero-section):not(.figures-bar) .section-heading-stack, #main .prizes-inner .prize-pool-headline"
        );
        headingGroups.forEach((heading) => {
          gsap.from(heading.children, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: "top 90%",
              once: true,
            },
          });
        });

        const groupConfigs: {
          container: string;
          item: string;
          stagger?: number;
        }[] = [
          { container: ".stage-grid", item: ".stage-card", stagger: 0.065 },
          { container: ".crew-split", item: ":scope > div", stagger: 0.1 },
          { container: ".tracks-row-top", item: ".track-card", stagger: 0.08 },
          {
            container: ".tracks-row-bottom",
            item: ".track-card",
            stagger: 0.07,
          },
          {
            container: ".milestone-rail",
            item: ".milestone-item",
            stagger: 0.07,
          },
          { container: ".round-grid", item: ".round-capsule", stagger: 0.1 },
          { container: ".schedule-split", item: ":scope > div", stagger: 0.1 },
          { container: ".sessions-block", item: ".session-row", stagger: 0.05 },
          {
            container: ".criteria-grid",
            item: ".criteria-card",
            stagger: 0.05,
          },
          { container: ".prize-podium", item: ".podium-card", stagger: 0.08 },
          {
            container: ".partners-cards-grid",
            item: ".partner-highlight-card",
            stagger: 0.1,
          },
          { container: ".venue-split", item: ":scope > div", stagger: 0.1 },
          { container: ".facility-grid", item: ".facility-card", stagger: 0.07 },
        ];

        groupConfigs.forEach(({ container, item, stagger = 0.07 }) => {
          const parent = document.querySelector<HTMLElement>(container);
          if (!parent) return;
          const items = parent.querySelectorAll<HTMLElement>(item);
          if (items.length === 0) return;

          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: parent,
              start: "top 90%",
              once: true,
            },
          });
        });

        const singleReveals = gsap.utils.toArray<HTMLElement>(
          ".recognitions-panel, .submission-box, .rules-split, .eligibility-wrap, .coordinators-bar, .faq-split, .final-call-cta"
        );
        singleReveals.forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });
      });
    }

    async function initLocomotive() {
      const { default: LocomotiveScroll } = await import("locomotive-scroll");
      if (isDisposed) return;

      locomotive = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.068,
          smoothWheel: true,
          wheelMultiplier: 0.92,
          touchMultiplier: 1.15,
        },
        scrollCallback: () => {
          ScrollTrigger.update();
        },
        initCustomTicker: (render: () => void) => {
          const tickerFn = () => render();
          tickerMap.set(render, tickerFn);
          gsap.ticker.add(tickerFn);
        },
        destroyCustomTicker: (render: () => void) => {
          const tickerFn = tickerMap.get(render);
          if (tickerFn) {
            gsap.ticker.remove(tickerFn);
            tickerMap.delete(render);
          }
        },
      }) as LocomotiveScrollLike;

      syncScrollLock();

      bodyObserver = new MutationObserver(syncScrollLock);
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });

      htmlObserver = new MutationObserver(syncScrollLock);
      htmlObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      contentResizeObserver = new ResizeObserver(() => {
        window.clearTimeout(resizeDebounce);
        resizeDebounce = window.setTimeout(() => {
          locomotive?.resize();
          ScrollTrigger.refresh();
        }, 120);
      });
      contentResizeObserver.observe(document.body);

      if (window.location.hash && window.location.hash !== "#top") {
        const hashTarget = document.querySelector<HTMLElement>(
          window.location.hash
        );
        if (hashTarget) {
          window.setTimeout(() => {
            locomotive?.scrollTo(hashTarget, {
              offset: -80,
              duration: 1.25,
              easing: LIQUID_EASE,
            });
          }, 120);
        }
      }
    }

    document.addEventListener("click", handleAnchorClick);
    void initLocomotive();

    return () => {
      isDisposed = true;
      window.clearTimeout(resizeDebounce);
      document.removeEventListener("click", handleAnchorClick);
      bodyObserver?.disconnect();
      htmlObserver?.disconnect();
      contentResizeObserver?.disconnect();
      scrollMm?.revert();
      gsapCtx.revert();
      locomotive?.destroy();
      locomotive = null;
      tickerMap.forEach((fn) => gsap.ticker.remove(fn));
      tickerMap.clear();
    };
  }, [pathname]);

  return null;
}
