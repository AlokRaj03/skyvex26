import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  awards,
  campusDate,
  faqs,
  registrationUrl,
  shortlistWindow,
  submissionDeadline,
  tracks,
} from "./eventData";
import titLogo from "../assets/tit-crest-1999.webp";
import studentCouncilLogo from "../assets/student-council-logo.png";
import codingThinkerLogo from "../assets/coding-thinker-logo.png";
import titMainBuilding from "../assets/tit-main-building.webp";
import astronaut from "../assets/skyvex-astronaut.svg";

const SpaceScene = lazy(() => import("./components/SpaceScene"));

const navigation = [
  { label: "Home", href: "#top" },
  { label: "How it works", href: "#rounds" },
  { label: "Tracks", href: "#tracks" },
  { label: "Prizes", href: "#prizes" },
  { label: "Venue", href: "#venue" },
  { label: "FAQ", href: "#faq" },
  { label: "Participant Guide", href: "participant-guide/" },
];

function showIntroThisSession() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return window.sessionStorage.getItem("skyvex26-intro-seen") !== "true";
  } catch {
    return false;
  }
}

function useCoarsePointer() {
  const [coarsePointer, setCoarsePointer] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return coarsePointer;
}

function MotionRuntime({ reducedMotion }: { reducedMotion: boolean }) {
  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: 0.09 });
    const tick = (time: number) => lenis.raf(time * 1000);
    const syncScroll = () => ScrollTrigger.update();

    lenis.on("scroll", syncScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", syncScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 22, rotateX: 1.5 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.68,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });
    });

    return () => context.revert();
  }, [reducedMotion]);

  return null;
}

function RegisterLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`register-button${compact ? " register-button--compact" : ""}`}
      href={registrationUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Register on Unstop <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Header({ guide = false }: { guide?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const homeHref = guide ? "../index.html" : "#top";

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand-lockup" href={homeHref} aria-label="SKYVEX '26 home">
          <img className="brand-logo" src={titLogo} alt="" />
          <span className="brand-wordmark">
            <strong>SKYVEX <em>'26</em></strong>
            <small>Student Council · TIT Bhopal</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const href = guide
              ? item.href.startsWith("#")
                ? `../index.html${item.href}`
                : item.href === "participant-guide/"
                  ? "./"
                  : `../${item.href}`
              : item.href;
            return (
              <a key={item.label} href={href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            );
          })}
          <RegisterLink compact />
        </nav>
      </header>
    </>
  );
}

function TrackIcon({ name }: { name: (typeof tracks)[number]["icon"] }) {
  switch (name) {
    case "health":
      return <path d="M24 39 8.5 24.5a9 9 0 0 1 13-12.4L24 15l2.5-2.9a9 9 0 0 1 13 12.4L24 39Zm-12-14h8l3-6 4 12 3-6h6" />;
    case "agriculture":
      return <path d="M24 42V20m0 9c-9 0-14-5-14-13 9 0 14 5 14 13Zm0-7c0-9 5-14 14-14 0 9-5 14-14 14ZM16 42h16" />;
    case "climate":
      return <><circle cx="24" cy="24" r="18" /><path d="M6 24h36M24 6c5 5 8 11 8 18s-3 13-8 18c-5-5-8-11-8-18s3-13 8-18Z" /></>;
    case "trust":
      return <><path d="M24 5 39 11v11c0 10-6 16-15 21C15 38 9 32 9 22V11l15-6Z" /><rect x="19" y="21" width="10" height="9" rx="2" /><path d="M21 21v-3a3 3 0 0 1 6 0v3" /></>;
    case "education":
      return <path d="m5 17 19-10 19 10-19 10L5 17Zm8 5v10c6 6 16 6 22 0V22m8-4v14M19 38h10" />;
  }
}

function StaticSpaceScene() {
  return (
    <div
      className="space-scene"
      role="img"
      aria-label="An astronaut reaches toward a blue holographic cube above Earth's glowing horizon"
    >
      <div className="space-fallback" aria-hidden="true">
        <div className="fallback-earth" />
        <div className="fallback-orbit fallback-orbit-blue" />
        <div className="fallback-orbit fallback-orbit-lime" />
        <div className="fallback-cube"><span>SKYVEX '26</span></div>
      </div>
      <img className="space-astronaut" src={astronaut} alt="" />
      <span className="space-caption" aria-hidden="true">
        BUILD<br /><b>BEYOND BOUNDARIES</b>
      </span>
    </div>
  );
}

function Hero({ reducedMotion, simpleParticles }: { reducedMotion: boolean; simpleParticles: boolean }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Student Council, TIT Bhopal Presents
        </motion.p>
        <motion.h1
          className="hero-title"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
        >
          <span>SKYVEX</span> <em>'26</em>
          <small>National Startup Hackathon</small>
        </motion.h1>
        <motion.p
          className="hero-description"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.32 }}
        >
          Pitch online. If shortlisted, build and demo a working solution in 24 hours at TIT Bhopal.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.44 }}
        >
          <RegisterLink />
          <a className="secondary-button" href="#tracks">Explore Tracks <span aria-hidden="true">↓</span></a>
        </motion.div>
        <p className="deadline-callout">
          <span aria-hidden="true">◷</span> Pitch deck deadline · <strong>{submissionDeadline}</strong>
        </p>
      </div>
      <Suspense fallback={<StaticSpaceScene />}>
        <SpaceScene reducedMotion={reducedMotion} simpleParticles={simpleParticles} />
      </Suspense>
    </section>
  );
}

function EventFacts() {
  const facts = [
    { value: "₹1,00,000", label: "Prize pool", icon: "₹" },
    { value: "Teams of 3–4", label: "Cross-college teams welcome", icon: "◇" },
    { value: "Full-time UG / PG", label: "Students at recognized Indian institutions", icon: "✦" },
    { value: "TIT Bhopal", label: "On-campus final", icon: "⌖" },
  ];

  return (
    <section className="facts-strip" aria-label="Event at a glance">
      {facts.map((fact) => (
        <article className="fact-card" data-reveal key={fact.label}>
          <span className="fact-icon" aria-hidden="true">{fact.icon}</span>
          <div><strong>{fact.value}</strong><small>{fact.label}</small></div>
        </article>
      ))}
    </section>
  );
}

function Rounds() {
  return (
    <section className="content-section rounds-section" id="rounds">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">01 / How it works</p>
        <h2>Two rounds.<br /><em>One launch.</em></h2>
        <p>Start with a clear pitch. If shortlisted, bring your team to campus to build, test, and demo.</p>
      </div>
      <div className="round-grid">
        <article className="round-card" data-reveal>
          <span className="round-index">ROUND 01</span>
          <p className="round-label">Free · Online elimination</p>
          <h3>Pitch your idea</h3>
          <p>Submit one PPTX or PDF pitch deck per team, explaining the problem, users, and your proposed solution.</p>
          <div className="round-detail"><span>Submission deadline</span><strong>{submissionDeadline}</strong></div>
          <div className="round-detail"><span>Shortlist announcement</span><strong>{shortlistWindow}</strong></div>
        </article>
        <article className="round-card round-card--highlight" data-reveal>
          <span className="round-index">ROUND 02</span>
          <p className="round-label">Shortlisted teams · On campus</p>
          <h3>Build &amp; demo</h3>
          <p>Build and present a working solution in a 24-hour hackathon at Technocrats Institute of Technology, Bhopal.</p>
          <div className="round-detail"><span>Campus date</span><strong>{campusDate}</strong></div>
          <div className="round-detail"><span>Participation fee</span><strong>₹350 per shortlisted participant</strong></div>
        </article>
      </div>
      <a className="text-link guide-inline-link" href="participant-guide/">
        Read submission, judging &amp; event rules <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

function TracksSection() {
  return (
    <section className="content-section tracks-section" id="tracks">
      <div className="section-heading section-heading--row" data-reveal>
        <div>
          <p className="eyebrow">02 / Choose your track</p>
          <h2>Build for a<br /><em>better tomorrow.</em></h2>
        </div>
        <p>Choose a challenge area. Bring your own idea or start with an official problem statement when the catalogue is published.</p>
      </div>
      <div className="track-grid">
        {tracks.map((track, index) => (
          <article className="track-card" data-reveal key={track.name}>
            <span className="track-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" focusable="false"><TrackIcon name={track.icon} /></svg>
            </span>
            <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{track.name}</h3>
            <p>{track.description}</p>
            <a href="#problem-catalogue">Problem catalogue <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
      <p className="catalogue-note" id="problem-catalogue">
        Official problem statements are coming soon. Teams may also bring their own idea within any track.
      </p>
    </section>
  );
}

function PrizesAndPartners() {
  return (
    <section className="content-section prizes-section" id="prizes">
      <div className="section-heading section-heading--row" data-reveal>
        <div>
          <p className="eyebrow">03 / Prizes &amp; partners</p>
          <h2>Recognize the<br /><em>builders.</em></h2>
        </div>
        <p>Podium amounts currently published by the organizers:</p>
      </div>
      <div className="prize-grid">
        {awards.map((award, index) => (
          <article className="prize-card" data-reveal key={award.place}>
            <span>0{index + 1} · {award.place}</span>
            <strong>{award.amount}</strong>
          </article>
        ))}
      </div>
      <p className="prize-note">
        These published podium amounts total ₹86,000. The remaining ₹14,000 of the announced prize pool has no published allocation yet.
      </p>
      <div className="partner-row" aria-label="Official partners">
        <article className="partner-tile" data-reveal>
          <img src={codingThinkerLogo} alt="Coding Thinker" loading="lazy" />
          <span><small>Official Prize Partner</small><strong>Coding Thinker</strong></span>
        </article>
        <article className="partner-tile partner-tile--unstop" data-reveal>
          <span className="unstop-wordmark" aria-hidden="true">unstop</span>
          <span><small>Official Registration Platform</small><strong>Unstop</strong></span>
        </article>
      </div>
      <a className="text-link" href="partners/">All partners &amp; sponsors <span aria-hidden="true">↗</span></a>
    </section>
  );
}

function Venue() {
  return (
    <section className="content-section venue-section" id="venue">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">04 / Venue</p>
        <h2>Meet at TIT.<br /><em>Bhopal.</em></h2>
      </div>
      <div className="venue-card" data-reveal>
        <img
          className="venue-image"
          src={titMainBuilding}
          alt="Main campus building at Technocrats Institute of Technology, Bhopal"
          loading="lazy"
        />
        <div className="venue-copy">
          <p className="eyebrow">On-campus final</p>
          <h3>Technocrats Institute of Technology</h3>
          <p>Bhopal, Madhya Pradesh, India</p>
          <a className="secondary-button" href="participant-guide/#logistics">
            Venue &amp; Participant Guide <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="content-section faq-section" id="faq">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">05 / FAQ</p>
        <h2>Quick answers.<br /><em>Then build.</em></h2>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details className="faq-item" data-reveal key={faq.question} open={index === 0}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
      <a className="text-link" href="participant-guide/">
        Full eligibility, rules, judging &amp; logistics <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

function ClosingBanner() {
  return (
    <section className="closing-banner" data-reveal>
      <div>
        <p className="eyebrow">Your idea starts here</p>
        <h2>Bring a problem worth solving.</h2>
      </div>
      <RegisterLink />
    </section>
  );
}

export function Footer({ guide = false }: { guide?: boolean }) {
  const home = guide ? "../index.html" : "";
  const route = (path: string) => guide ? `../${path}` : path;

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-identity">
        <a className="footer-wordmark" href={`${home}#top`}>SKYVEX <em>'26</em></a>
        <p>National Startup Hackathon<br />Student Council · TIT Bhopal</p>
        <div className="footer-logos" aria-label="Hosted by TIT and Student Council">
          <img src={titLogo} alt="Technocrats Institute of Technology" loading="lazy" />
          <img src={studentCouncilLogo} alt="TIT Student Council" loading="lazy" />
        </div>
      </div>
      <div>
        <h2>Contact</h2>
        <a href="mailto:Studentcouncil@technocratsgroup.edu.in">Studentcouncil@technocratsgroup.edu.in</a>
        <p>Phone: <a href="tel:+917903061212">7903061212</a></p>
        <a href="https://chat.whatsapp.com/FpMLNtUkL4O00HO24RLzcZ" target="_blank" rel="noopener noreferrer">WhatsApp the Student Council</a>
      </div>
      <div>
        <h2>Explore</h2>
        <a href={route("participant-guide/")}>Participant Guide</a>
        <a href={route("judges-and-mentors/index.html")}>Judges &amp; Mentors</a>
        <a href={route("core-team/index.html")}>Core Team</a>
        <a href={route("partners/")}>All Partners</a>
      </div>
      <div>
        <h2>Follow</h2>
        <a href="https://www.instagram.com/studentcounciltit?stkn=MW1sdjNsMjVzYmJsOA==" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://www.facebook.com/p/Student-Council-TIT-61573110713333/" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="https://www.linkedin.com/company/student-council-tit/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://youtube.com/@studentcounciltit?si=0xxqGhoqAbCDVQRY" target="_blank" rel="noopener noreferrer">YouTube</a>
      </div>
      <p className="footer-credit">Official Prize Partner · Coding Thinker</p>
    </footer>
  );
}

function LaunchIntro({ onFinish }: { onFinish: () => void }) {
  const skipButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      window.sessionStorage.setItem("skyvex26-intro-seen", "true");
    } catch {
      onFinish();
      return;
    }

    const timer = window.setTimeout(onFinish, 3540);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onFinish();
    };

    document.addEventListener("keydown", handleKeyDown);
    skipButton.current?.focus({ preventScroll: true });

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onFinish]);

  return (
    <motion.div
      className="launch-intro"
      role="dialog"
      aria-modal="true"
      aria-label="SKYVEX rocket launch introduction"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.46 } }}
    >
      <div className="launch-exhaust" aria-hidden="true" />
      <svg className="launch-rocket" viewBox="0 0 100 180" aria-hidden="true">
        <path d="M31 104 13 130l26-6M69 104l18 26-26-6" className="rocket-fin" />
        <path d="M50 8C32 26 27 52 27 86v38h46V86C73 52 68 26 50 8Z" className="rocket-body" />
        <path d="M50 47a14 14 0 1 0 0 28 14 14 0 0 0 0-28Z" className="rocket-window" />
        <path d="M42 101h16M42 111h16" className="rocket-mark" />
        <path d="M39 124c0 20 4 34 11 48 7-14 11-28 11-48Z" className="rocket-flame" />
      </svg>
      <button ref={skipButton} className="intro-skip" type="button" onClick={onFinish}>
        Skip Intro <span aria-hidden="true">→</span>
      </button>
    </motion.div>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const simpleParticles = useCoarsePointer();
  const [introActive, setIntroActive] = useState(showIntroThisSession);
  const mainRef = useRef<HTMLElement>(null);
  const finishIntro = useCallback(() => setIntroActive(false), []);

  useEffect(() => {
    if (!introActive) mainRef.current?.focus({ preventScroll: true });
  }, [introActive]);

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? "always" : "user"}>
      <MotionRuntime reducedMotion={prefersReducedMotion} />
      <div className="app-content" inert={introActive} aria-hidden={introActive}>
        <Header />
        <main id="main" ref={mainRef} tabIndex={-1}>
          <Hero reducedMotion={prefersReducedMotion} simpleParticles={simpleParticles} />
          <EventFacts />
          <Rounds />
          <TracksSection />
          <PrizesAndPartners />
          <Venue />
          <FaqSection />
          <ClosingBanner />
        </main>
        <Footer />
      </div>
      <AnimatePresence>
        {introActive && <LaunchIntro onFinish={finishIntro} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
