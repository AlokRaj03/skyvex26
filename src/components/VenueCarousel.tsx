"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const VENUE_SLIDES = [
  {
    src: "/assets/tit-main-building.webp",
    alt: "Technocrats Institute of Technology main campus building in Bhopal",
  },
  {
    src: "/assets/tit-campus.webp",
    alt: "Aerial view of the TIT Bhopal campus",
  },
  {
    src: "/assets/tit-campus-gate.jpeg",
    alt: "Entrance gate of the TIT Bhopal campus",
  },
] as const;

export function VenueCarousel() {
  const [slideIndex, setSlideIndex] = useState(0);
  const timerRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);

  const stopCarousel = useCallback(() => {
    window.clearInterval(timerRef.current);
    timerRef.current = 0;
  }, []);

  const startCarousel = useCallback(() => {
    window.clearInterval(timerRef.current);
    if (!visibleRef.current || document.hidden) return;
    timerRef.current = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % VENUE_SLIDES.length);
    }, 3500);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(
        (entries) => {
          visibleRef.current = Boolean(entries[0]?.isIntersecting);
          if (visibleRef.current && !document.hidden) {
            startCarousel();
          } else {
            stopCarousel();
          }
        },
        { rootMargin: "120px" }
      );
      observer.observe(el);
    }

    startCarousel();

    function handleVisibility() {
      if (document.hidden || !visibleRef.current) {
        stopCarousel();
      } else {
        startCarousel();
      }
    }

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      stopCarousel();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [startCarousel, stopCarousel]);

  function selectSlide(nextIndex: number) {
    setSlideIndex((nextIndex + VENUE_SLIDES.length) % VENUE_SLIDES.length);
    startCarousel();
  }

  return (
    <div ref={containerRef} className="venue-left">
      <figure
        className="venue-photo-card"
        aria-label="TIT campus image carousel"
      >
        <div className="venue-image-window">
          <div className="venue-slides">
            {VENUE_SLIDES.map((slide, index) => (
              <img
                key={slide.src}
                className={
                  index === slideIndex ? "venue-slide active" : "venue-slide"
                }
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
          <button
            className="venue-carousel-button venue-prev"
            type="button"
            aria-label="Previous campus image"
            onClick={() => selectSlide(slideIndex - 1)}
          >
            &#8592;
          </button>
          <button
            className="venue-carousel-button venue-next"
            type="button"
            aria-label="Next campus image"
            onClick={() => selectSlide(slideIndex + 1)}
          >
            &#8594;
          </button>
          <div className="venue-carousel-dots" aria-label="Choose campus image">
            {VENUE_SLIDES.map((slide, index) => {
              const active = index === slideIndex;
              return (
                <button
                  key={slide.src}
                  className={active ? "venue-dot active" : "venue-dot"}
                  type="button"
                  aria-label={`Show campus image ${index + 1}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => selectSlide(index)}
                />
              );
            })}
          </div>
        </div>
        <figcaption className="venue-caption">
          <strong>TIT · BHOPAL</strong>
          <span>On-campus final</span>
        </figcaption>
      </figure>

      <div className="campus-locator">
        <div className="campus-locator-map" aria-hidden="true">
          <svg viewBox="0 0 440 120" fill="none">
            <rect width="440" height="120" fill="#eef2ff" />
            <path
              d="M0 32 L440 82 M120 0 L195 120 M310 0 L240 120 M0 92 Q220 52 440 44"
              stroke="#cbd4ef"
              strokeWidth="2.5"
            />
            <circle cx="220" cy="56" r="22" fill="#2f7bff" fillOpacity="0.14" />
            <path
              d="M220 26C210.059 26 202 34.059 202 44C202 57.5 220 74 220 74C220 74 238 57.5 238 44C238 34.059 229.941 26 220 26Z"
              fill="#2f7bff"
            />
            <circle cx="220" cy="44" r="5.5" fill="#ffffff" />
          </svg>
        </div>
        <a
          className="campus-map-link"
          href="https://maps.google.com/?q=Technocrats+Institute+of+Technology+Bhopal+Madhya+Pradesh"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open campus map <span aria-hidden="true">&#8599;</span>
        </a>
        <p className="campus-locator-note">Illustrated locator · not to scale</p>
      </div>
    </div>
  );
}
