import Link from "next/link";
import { SKYVEX_DATA } from "@/data/event";
import { SKYVEX_PARTNERS } from "@/data/partners";

const MARQUEE_WORDS = ["UNSTOP", "CODING THINKER", "UNSTOP", "CODING THINKER"];

export function PartnerShowcase() {
  const featuredPartners = SKYVEX_PARTNERS.filter(
    (partner) => partner.featured
  ).sort((a, b) => a.order - b.order);

  if (featuredPartners.length === 0) {
    return null;
  }

  return (
    <section
      id="partners-showcase"
      className="band-midnight"
      aria-labelledby="partners-showcase-title"
    >
      <div className="section-container">
        <div className="mission-chapter">
          <span className="beacon-dot" aria-hidden="true" />
          <p>09 &nbsp; / &nbsp; GROUND CONTROL</p>
        </div>

        <div className="section-heading-stack">
          <p className="section-kicker">PARTNERS &amp; SPONSORS</p>
          <h2 id="partners-showcase-title" className="display-h2">
            The people behind SKYVEX.
          </h2>
          <p className="section-intro-copy">
            Meet the organizations powering innovation at SKYVEX &rsquo;26.
          </p>
        </div>

        <div className="partners-cards-grid">
          <Link className="partner-highlight-card" href="/partners">
            <div className="partner-lockup">
              <img
                className="partner-lockup-logo"
                src="/figma/a98cc.png"
                alt="Coding Thinker"
              />
              <div className="partner-lockup-text">
                <p className="partner-lockup-name">Coding Thinker</p>
                <p className="partner-role-label">OFFICIAL PRIZE PARTNER</p>
              </div>
            </div>
          </Link>

          <a
            className="partner-highlight-card"
            href={
              SKYVEX_DATA.unstopEventUrl ||
              "https://unstop.com"
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="partner-lockup-text">
              <p className="partner-unstop-name">Unstop</p>
              <p className="partner-role-label">
                OFFICIAL REGISTRATION PLATFORM
              </p>
            </div>
          </a>
        </div>

        <div
          className="partner-marquee-strip"
          aria-label="Featured SKYVEX '26 partners"
        >
          <div className="partner-marquee-track-mission" aria-hidden="true">
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className="partner-marquee-group-mission">
                {MARQUEE_WORDS.map((word, index) => (
                  <span
                    key={`${dupIndex}-${index}`}
                    style={{ display: "inline-flex", alignItems: "center", gap: "120px" }}
                  >
                    <span className="partner-marquee-word">{word}</span>
                    <span className="partner-marquee-star">&#10022;</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="sr-only" data-featured-partner-names>
            {`Featured partners: ${featuredPartners.map((p) => p.name).join(", ")}.`}
          </p>
        </div>

        <div className="partners-explore-row">
          <Link className="btn-secondary" href="/partners">
            Explore all partners <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
