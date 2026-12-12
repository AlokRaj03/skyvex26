"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  depth: number;
  radius: number;
  alpha: number;
  phase: number;
  color: string;
}

const STAR_COLORS = [
  "#f4f6ff",
  "#d0daff",
  "#d0daff",
  "#9ec0ff",
  "#ff8a3d",
] as const;

export function SpaceStarfield({
  className = "hero-starfield",
  bright = false,
}: {
  className?: string;
  bright?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    let stars: Star[] = [];

    function createStars(count: number) {
      stars = Array.from({ length: count }, (_, idx) => {
        const layerRoll = idx % 10;
        const depth = layerRoll < 5 ? 0.35 : layerRoll < 8 ? 0.78 : 1.4;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          depth,
          radius: bright
            ? Math.random() * 1.6 + 0.9
            : depth < 0.5
              ? Math.random() * 0.9 + 0.45
              : depth < 1
                ? Math.random() * 1.2 + 0.7
                : Math.random() * 1.6 + 0.9,
          alpha: bright ? 0.88 : depth < 0.5 ? 0.38 : depth < 1 ? 0.65 : 0.9,
          phase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[idx % STAR_COLORS.length],
        };
      });
    }

    function resize() {
      if (!canvas || !ctx) return;
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = width < 768 ? 72 : 140;
      createStars(starCount);
    }

    function handlePointerMove(event: PointerEvent) {
      if (reducedMotion || !isVisible || event.pointerType !== "mouse") return;
      targetMouseX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMouseY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }

    function handleScroll() {
      if (!isVisible) return;
      const nextY = window.scrollY;
      scrollVelocity = Math.max(-28, Math.min(28, (nextY - lastScrollY) * 0.45));
      lastScrollY = nextY;
    }

    function render(now: number) {
      rafId = 0;
      if (!ctx || !isVisible) return;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;
      scrollVelocity *= 0.9;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const pxOffsetX = -smoothMouseX * 26 * star.depth;
        const pxOffsetY = -smoothMouseY * 18 * star.depth;

        let drawX = (star.x + pxOffsetX) % width;
        let drawY = (star.y + pxOffsetY) % height;
        if (drawX < 0) drawX += width;
        if (drawY < 0) drawY += height;

        const twinkle = reducedMotion
          ? 1
          : 0.72 + Math.sin(now * 0.0018 + star.phase) * 0.28;

        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = star.color;

        const streak = Math.abs(scrollVelocity) * 0.45 * star.depth;
        if (streak > 1.2 && !reducedMotion) {
          ctx.fillRect(
            drawX - star.radius * 0.6,
            drawY - streak * 0.5,
            star.radius * 1.2,
            star.radius * 1.2 + streak
          );
        } else if (star.radius <= 1.25) {
          const d = star.radius * 1.85;
          ctx.fillRect(drawX - star.radius, drawY - star.radius, d, d);
        } else {
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function startLoop() {
      if (!reducedMotion && isVisible && !rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    resize();
    if (reducedMotion) {
      render(0);
    } else {
      startLoop();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
