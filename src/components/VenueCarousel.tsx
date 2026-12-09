"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const VENUE_SLIDES = [
  {
    src: "/assets/tit-main-building.png",
    alt: "Technocrats Institute of Technology main campus building in Bhopal",
  },
  {
    src: "/assets/tit-campus.jpeg",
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

  const startCarousel = useCallback(() => {
    window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % VENUE_SLIDES.length);
    }, 3500);
  }, []);

  useEffect(() => {
    startCarousel();

    function handleVisibility() {
      if (document.hidden) {
        window.clearInterval(timerRef.current);
      } else {
        startCarousel();
      }
    }

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.clearInterval(timerRef.current);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [startCarousel]);

  function selectSlide(nextIndex: number) {
    setSlideIndex(
      (nextIndex + VENUE_SLIDES.length) % VENUE_SLIDES.length
    );
    startCarousel();
  }

  return (
    <figure className="venue-photo" aria-label="TIT campus image carousel">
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
      <figcaption>
        <strong>TIT · BHOPAL</strong>
        <span>On-campus final</span>
      </figcaption>
    </figure>
  );
}
