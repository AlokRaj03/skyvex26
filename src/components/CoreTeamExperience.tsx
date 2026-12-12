"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SKYVEX_TEAM, type TeamMember } from "@/data/team";

type Direction = "next" | "previous";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function PortraitCard({
  member,
  position,
  direction,
  animate,
}: {
  member: TeamMember;
  position: "previous" | "active" | "next";
  direction: Direction;
  animate: boolean;
}) {
  const activeClass = position === "active" ? " is-active" : "";
  const directionClass =
    position === "active" && animate ? ` is-entering-${direction}` : "";

  return (
    <article
      className={`portrait-card portrait-${position}${activeClass}${directionClass}`}
    >
      {member.photo ? (
        <img
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          draggable={false}
        />
      ) : (
        <div
          className="portrait-placeholder"
          aria-label={`Portrait for ${member.name} coming soon`}
        >
          {getInitials(member.name)}
        </div>
      )}
    </article>
  );
}

function MemberLinkIcon({ label }: { label: string }) {
  if (label === "Portfolio") {
    return (
      <svg viewBox="0 0 24 24" className="icon-portfolio">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    );
  }
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="icon-linkedin">
        <path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM9 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H9z" />
      </svg>
    );
  }
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="icon-instagram">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" className="icon-dot" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="icon-github">
      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5v-2c-2 .4-2.5-.8-2.5-.8-.3-.8-.8-1-0.8-1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.9 2.2.7.1-.5.3-.9.5-1.1-1.6-.2-3.3-.8-3.3-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2 0 0 .7-.2 2.1.8a7.3 7.3 0 0 1 3.8 0c1.4-1 2.1-.8 2.1-.8.4 1 .2 1.8.1 2 .5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.3 3.7.3.3.5.7.5 1.4v2.5A9.5 9.5 0 0 0 12 2.5Z" />
    </svg>
  );
}

export function CoreTeamExperience() {
  const teamMembers = SKYVEX_TEAM;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>("next");
  const [animateTransition, setAnimateTransition] = useState(false);
  const [detailsChanging, setDetailsChanging] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);
  const [bioOpen, setBioOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeMember = teamMembers[activeIndex];

  useEffect(() => {
    if (!animateTransition) return;
    setDetailsChanging(true);
    let rafId = 0;
    const raf1 = window.requestAnimationFrame(() => {
      rafId = window.requestAnimationFrame(() => {
        setDetailsChanging(false);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(rafId);
    };
  }, [transitionKey, animateTransition]);

  function showMember(nextIdx: number, nextDirection: Direction) {
    if (teamMembers.length === 0) return;
    setActiveIndex((nextIdx + teamMembers.length) % teamMembers.length);
    setDirection(nextDirection);
    setAnimateTransition(true);
    setTransitionKey((prev) => prev + 1);
  }

  function openBioDialog() {
    if (!activeMember?.description) return;
    dialogRef.current?.showModal();
    setBioOpen(true);
  }

  function closeBioDialog() {
    dialogRef.current?.close();
    setBioOpen(false);
  }

  let visibleCards: {
    key: string;
    member: TeamMember;
    position: "previous" | "active" | "next";
  }[] = [];

  if (teamMembers.length === 1) {
    visibleCards = [
      { key: `${activeMember.name}-active`, member: activeMember, position: "active" },
    ];
  } else if (teamMembers.length === 2) {
    const neighbor = teamMembers[(activeIndex + 1) % teamMembers.length];
    visibleCards = [
      { key: `${neighbor.name}-prev`, member: neighbor, position: "previous" },
      { key: `${activeMember.name}-active`, member: activeMember, position: "active" },
    ];
  } else if (teamMembers.length >= 3) {
    const previous =
      teamMembers[(activeIndex - 1 + teamMembers.length) % teamMembers.length];
    const next = teamMembers[(activeIndex + 1) % teamMembers.length];
    visibleCards = [
      { key: `${previous.name}-prev-${transitionKey}`, member: previous, position: "previous" },
      { key: `${activeMember.name}-active-${transitionKey}`, member: activeMember, position: "active" },
      { key: `${next.name}-next-${transitionKey}`, member: next, position: "next" },
    ];
  }

  const profileLinks = activeMember
    ? ([
        ["Portfolio", activeMember.portfolio],
        ["LinkedIn", activeMember.linkedin],
        ["Instagram", activeMember.instagram],
        ["GitHub", activeMember.github],
      ] as [string, string | undefined][]).filter(([, url]) => Boolean(url))
    : [];

  return (
    <main id="main">
      <section className="team-intro" aria-labelledby="team-title">
        <div className="team-copy">
          <p className="eyebrow">
            <span></span> SKYVEX &apos;26 · Student organizers
          </p>
          <h1 id="team-title">
            Meet the
            <br />
            <em>Core Team</em>
          </h1>
          <p className="team-subtitle">
            The student organizers behind SKYVEX &apos;26.
          </p>
          <p className="team-description">
            A team of TIT students bringing ideas, people, and possibilities
            together.
          </p>
          <Link className="team-main-link" href="/#about">
            Discover SKYVEX <span aria-hidden="true">→</span>
          </Link>
        </div>

        <section className="team-stage" aria-label="Core team portraits">
          <div
            ref={viewportRef}
            className="portrait-viewport"
            id="portrait-viewport"
            tabIndex={0}
            aria-label="Organizer portrait carousel"
            onKeyDown={
              teamMembers.length > 1
                ? (event) => {
                    if (event.key === "ArrowLeft") {
                      event.preventDefault();
                      showMember(activeIndex - 1, "previous");
                    }
                    if (event.key === "ArrowRight") {
                      event.preventDefault();
                      showMember(activeIndex + 1, "next");
                    }
                  }
                : undefined
            }
            onPointerDown={
              teamMembers.length > 1
                ? (event) => {
                    touchStartXRef.current = event.clientX;
                    if (event.pointerType === "touch") {
                      viewportRef.current?.setPointerCapture(event.pointerId);
                    }
                  }
                : undefined
            }
            onPointerUp={
              teamMembers.length > 1
                ? (event) => {
                    if (touchStartXRef.current === null) return;
                    const swipeDistance =
                      event.clientX - touchStartXRef.current;
                    touchStartXRef.current = null;
                    if (Math.abs(swipeDistance) < 45) return;
                    const swipeDir: Direction =
                      swipeDistance < 0 ? "next" : "previous";
                    showMember(
                      activeIndex + (swipeDir === "next" ? 1 : -1),
                      swipeDir
                    );
                  }
                : undefined
            }
            onPointerCancel={() => {
              touchStartXRef.current = null;
            }}
          >
            {teamMembers.length === 0 ? (
              <div className="portrait-empty" role="status">
                <span className="portrait-mark" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <strong>
                  Team portraits
                  <br />
                  coming soon
                </strong>
              </div>
            ) : (
              visibleCards.map(({ key, member, position }) => (
                <PortraitCard
                  key={key}
                  member={member}
                  position={position}
                  direction={direction}
                  animate={animateTransition}
                />
              ))
            )}
          </div>
        </section>

        <aside
          ref={detailsRef}
          className={
            detailsChanging ? "member-details is-changing" : "member-details"
          }
          id="member-details"
          aria-live="polite"
          hidden={teamMembers.length === 0}
        >
          <p className="member-role">
            {activeMember
              ? activeMember.role
              : "SKYVEX '26 · Student Council, TIT Bhopal"}
          </p>
          <h2 id="member-name">
            {activeMember ? activeMember.name : "Meet the organizers soon"}
          </h2>
          <p className="member-summary" id="member-summary" hidden={!activeMember?.summary}>
            {activeMember?.summary ?? ""}
          </p>
          <button
            className="read-bio"
            id="read-bio"
            type="button"
            aria-haspopup="dialog"
            aria-controls="bio-dialog"
            aria-expanded={bioOpen}
            hidden={!activeMember?.description}
            onClick={openBioDialog}
          >
            Read bio <span aria-hidden="true">→</span>
          </button>
          <nav
            className="member-links"
            id="member-links"
            aria-label="Profile links"
            hidden={profileLinks.length === 0}
          >
            {profileLinks.map(([label, url]) => (
              <a
                key={label}
                className="member-link"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${activeMember.name} — ${label}`}
              >
                <span className="member-link-icon" aria-hidden="true">
                  <MemberLinkIcon label={label} />
                </span>
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div
          className="carousel-controls"
          id="carousel-controls"
          hidden={teamMembers.length <= 1}
        >
          <button
            className="carousel-arrow"
            id="previous-member"
            type="button"
            aria-label="Previous organizer"
            onClick={() => showMember(activeIndex - 1, "previous")}
          >
            ←
          </button>
          <span id="member-count" aria-live="polite">
            {`${String(activeIndex + 1).padStart(2, "0")} / ${String(
              teamMembers.length || 1
            ).padStart(2, "0")}`}
          </span>
          <button
            className="carousel-arrow"
            id="next-member"
            type="button"
            aria-label="Next organizer"
            onClick={() => showMember(activeIndex + 1, "next")}
          >
            →
          </button>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="bio-dialog"
        id="bio-dialog"
        data-lenis-prevent
        aria-labelledby="bio-dialog-name"
        aria-describedby="bio-dialog-description"
        onClose={() => setBioOpen(false)}
      >
        <div className="bio-dialog-header">
          <p className="member-role" id="bio-dialog-role">
            {activeMember?.role ?? ""}
          </p>
          <button
            className="bio-dialog-close"
            id="bio-dialog-close"
            type="button"
            aria-label="Close biography"
            onClick={closeBioDialog}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <h2 id="bio-dialog-name">{activeMember?.name ?? ""}</h2>
        <p id="bio-dialog-description">{activeMember?.description ?? ""}</p>
      </dialog>
    </main>
  );
}
