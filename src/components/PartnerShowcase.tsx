"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { SKYVEX_PARTNERS, type Partner } from "@/data/partners";

function MarqueeGroup({
  partners,
  hidden = false,
  groupRef,
}: {
  partners: Partner[];
  hidden?: boolean;
  groupRef?: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={groupRef}
      className="partner-marquee-group"
      role="list"
      aria-hidden={hidden ? "true" : undefined}
    >
      {partners.map((partner, index) => (
        <div
          key={`${partner.id}-${index}`}
          className="partner-marquee-item"
          role="listitem"
        >
          {partner.logo ? (
            <img
              src={partner.logo}
              alt={hidden ? "" : partner.name}
            />
          ) : (
            <span className="partner-text-mark">{partner.name}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function PartnerShowcase() {
  const featuredPartners = useMemo(
    () =>
      SKYVEX_PARTNERS.filter((partner) => partner.featured).sort(
        (a, b) => a.order - b.order
      ),
    []
  );

  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const filledGroupRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const touchTriggerRef = useRef<HTMLButtonElement>(null);

  const [repeatCount, setRepeatCount] = useState(2);
  const [marqueeDuration, setMarqueeDuration] = useState("42s");
  const [isActive, setIsActive] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);

  const repeatedPartners = useMemo(
    () => Array.from({ length: repeatCount }, () => featuredPartners).flat(),
    [repeatCount, featuredPartners]
  );

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee || featuredPartners.length === 0) return;

    function updateRepeatCount() {
      if (!marquee) return;
      const marqueeWidth = Math.max(
        marquee.clientWidth,
        window.innerWidth * 0.9
      );
      const itemsPerGroup = Math.max(
        1,
        Math.ceil((marqueeWidth * 1.3) / (220 * featuredPartners.length))
      );
      setRepeatCount(itemsPerGroup);
    }

    updateRepeatCount();

    let resizeTimer = 0;
    function handleResize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(updateRepeatCount, 120);
    }

    window.addEventListener("resize", handleResize);
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, [featuredPartners]);

  useEffect(() => {
    const filledGroup = filledGroupRef.current;
    if (!filledGroup) return;
    const duration = Math.max(25, Math.round(filledGroup.scrollWidth / 45));
    setMarqueeDuration(`${duration}s`);
  }, [repeatedPartners]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.inert = !overlayOpen;
  }, [overlayOpen]);

  if (featuredPartners.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="partners-showcase"
      className={
        isActive ? "section partner-showcase is-active" : "section partner-showcase"
      }
      tabIndex={0}
      aria-labelledby="partners-showcase-title"
      onPointerEnter={() => setOverlayOpen(true)}
      onPointerLeave={() => {
        const showcase = sectionRef.current;
        if (isActive || showcase?.contains(document.activeElement)) return;
        setOverlayOpen(false);
      }}
      onFocus={() => setOverlayOpen(true)}
      onBlur={(event) => {
        const showcase = sectionRef.current;
        if (showcase?.contains(event.relatedTarget as Node | null)) return;
        if (isActive) return;
        if (
          window.matchMedia("(hover: hover)").matches &&
          showcase?.matches(":hover")
        ) {
          return;
        }
        setOverlayOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !isActive) return;
        setIsActive(false);
        setOverlayOpen(false);
        touchTriggerRef.current?.focus();
      }}
    >
      <div className="section-heading">
        <p className="kicker">Partners &amp; Sponsors</p>
        <h2 id="partners-showcase-title">
          The people
          <br />
          <em>behind SKYVEX.</em>
        </h2>
      </div>
      <p className="partner-showcase-intro">
        Meet the organizations powering innovation at SKYVEX &apos;26.
      </p>
      <div className="partner-marquee" aria-label="Featured SKYVEX '26 partners">
        <div
          ref={marqueeRef}
          className="partner-marquee-track"
          data-partner-marquee
          aria-hidden="true"
          style={
            {
              "--partner-marquee-duration": marqueeDuration,
            } as React.CSSProperties
          }
        >
          <MarqueeGroup
            partners={repeatedPartners}
            groupRef={filledGroupRef}
          />
          <MarqueeGroup partners={repeatedPartners} hidden />
        </div>
      </div>
      <p className="sr-only" data-featured-partner-names>
        {`Featured partners: ${featuredPartners.map((p) => p.name).join(", ")}.`}
      </p>
      <button
        ref={touchTriggerRef}
        className="partner-touch-trigger"
        type="button"
        aria-expanded={isActive}
        aria-controls="partners-overlay"
        onClick={() => {
          const nextActive = !isActive;
          setIsActive(nextActive);
          setOverlayOpen(nextActive);
          if (!nextActive) touchTriggerRef.current?.blur();
        }}
      >
        Tap to explore partners <span aria-hidden="true">↓</span>
      </button>
      <div
        ref={overlayRef}
        className="partner-showcase-overlay"
        id="partners-overlay"
        aria-hidden={!overlayOpen}
      >
        <div className="partner-overlay-content">
          <p className="kicker">SKYVEX &apos;26 · In good company</p>
          <h3>Meet Our Amazing Partners</h3>
          <p>Discover the organizations powering innovation at SKYVEX &apos;26.</p>
          <Link className="partner-explore-button" href="/partners">
            Explore All Partners <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
