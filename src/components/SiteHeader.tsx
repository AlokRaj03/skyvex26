"use client";

import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { RegistrationButton } from "@/components/RegistrationButton";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#rounds", label: "Rounds" },
  { href: "#themes", label: "Tracks" },
  { href: "#timeline", label: "Timeline" },
  { href: "#schedule", label: "Schedule" },
  { href: "#guidelines", label: "Rules" },
  { href: "#partners-showcase", label: "Partners" },
  { href: "#faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const mobileNavigation = window.matchMedia("(max-width: 1180px)");

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleViewportChange() {
      setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeydown);
    mobileNavigation.addEventListener("change", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeydown);
      mobileNavigation.removeEventListener("change", handleViewportChange);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <BrandLogo href="#top" />

        <nav
          id="main-nav"
          className={menuOpen ? "main-nav open" : "main-nav"}
          aria-label="Main navigation"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              setMenuOpen(false);
            }
          }}
        >
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <div className="nav-mobile-register" data-registration-slot>
            <RegistrationButton />
          </div>
        </nav>

        <div className="header-actions" data-registration-slot>
          <RegistrationButton />
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
