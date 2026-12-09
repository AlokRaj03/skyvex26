import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import {
  SKYVEX_PARTNERS,
  SKYVEX_PARTNER_CATEGORIES,
} from "@/data/partners";
import "@/styles/partners.css";

export const metadata: Metadata = {
  title: "Partners & Sponsors — SKYVEX '26",
  description:
    "Meet the organizations supporting SKYVEX '26, the national student startup hackathon in Bhopal.",
};

export default function PartnersPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header partners-header">
        <div className="site-header-inner">
          <BrandLogo href="/" />
          <Link className="partners-back" href="/#partners-showcase">
            Back to event <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
      </header>

      <main id="main" className="partners-directory">
        <section
          className="partners-page-hero"
          aria-labelledby="partners-page-title"
        >
          <p className="section-kicker">SKYVEX &rsquo;26 · In good company</p>
          <h1 id="partners-page-title">
            Meet Our
            <br />
            <em>Amazing Partners</em>
          </h1>
          <p>Discover the organizations powering innovation at SKYVEX &apos;26.</p>
          <span className="partners-hero-mark" aria-hidden="true">
            S<span>/</span>26
          </span>
        </section>

        <div
          id="partner-categories"
          className="partner-categories"
          aria-live="polite"
        >
          {SKYVEX_PARTNER_CATEGORIES.map((categoryName) => {
            const categoryPartners = SKYVEX_PARTNERS.filter(
              (partner) => partner.category === categoryName
            ).sort((a, b) => a.order - b.order);

            return (
              <section key={categoryName} className="partner-category-section">
                <div className="partner-category-heading">
                  <h2>{categoryName}</h2>
                  <span>{String(categoryPartners.length).padStart(2, "0")}</span>
                </div>

                {categoryPartners.length ? (
                  <div className="partner-directory-grid">
                    {categoryPartners.map((partner) => (
                      <article
                        key={partner.id}
                        className="partner-directory-card"
                      >
                        <div className="partner-directory-logo">
                          {partner.logo ? (
                            <img
                              src={partner.logo}
                              alt={`${partner.name} logo`}
                              loading="lazy"
                            />
                          ) : (
                            <span
                              className="partner-directory-text-mark"
                              aria-label={`${partner.name}; logo not provided`}
                            >
                              {partner.name}
                            </span>
                          )}
                        </div>
                        <p className="partner-directory-category">
                          {partner.category}
                        </p>
                        <h3>{partner.name}</h3>
                        <p className="partner-directory-description">
                          {partner.description}
                        </p>
                        {partner.website ? (
                          <a
                            className="partner-website"
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${partner.name} website`}
                          >
                            Visit website
                          </a>
                        ) : null}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="partner-category-pending">
                    Organizations in this category will be listed once
                    confirmed.
                  </p>
                )}
              </section>
            );
          })}
        </div>

        <section className="partners-contact">
          <p className="section-kicker">Grow with us</p>
          <h2>Interested in partnering?</h2>
          <a
            className="partner-explore-button"
            href="mailto:Studentcouncil@technocratsgroup.edu.in?subject=SKYVEX%20'26%20Partnership"
          >
            Contact the Student Council <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>

      <footer className="partners-footer">
        <Link className="footer-title" href="/">
          SKYVEX &apos;26
        </Link>
        <p>
          Organized by the Student Council,
          <br />
          Technocrats Institute of Technology, Bhopal (M.P.)
        </p>
        <a href="mailto:Studentcouncil@technocratsgroup.edu.in">
          Studentcouncil@technocratsgroup.edu.in
        </a>
      </footer>
    </>
  );
}
