import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { PeopleCard } from "@/components/PeopleCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SKYVEX_PEOPLE } from "@/data/people";
import "@/styles/people.css";

export const metadata: Metadata = {
  title: "Judges & Mentors — SKYVEX '26",
  description:
    "Meet the judges and mentors for SKYVEX '26, the National Startup Hackathon at TIT Bhopal.",
};

export default function JudgesAndMentorsPage() {
  const judges = SKYVEX_PEOPLE.filter(
    (profile) => profile.category.toLowerCase() === "judge"
  );
  const mentors = SKYVEX_PEOPLE.filter(
    (profile) => profile.category.toLowerCase() === "mentor"
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header people-directory-header">
        <div className="site-header-inner">
          <BrandLogo href="/" />
          <Link className="people-back-link" href="/">
            Back to event <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
      </header>

      <main id="main">
        <section
          className="people-roster-section people-judges-section"
          aria-labelledby="judges-title"
        >
          <div className="people-roster-heading">
            <p className="eyebrow">
              <span></span> SKYVEX &apos;26 · Evaluation panel
            </p>
            <h1 id="judges-title">
              Our <em>Judges</em>
            </h1>
            <p className="people-roster-intro">
              Meet the experts who will evaluate ideas and help recognize
              promising solutions.
            </p>
          </div>
          <div className="people-grid" id="judges-grid">
            {judges.length ? (
              judges.map((profile) => (
                <PeopleCard
                  key={`${profile.name}-${profile.category}`}
                  profile={profile}
                  includeBio={false}
                />
              ))
            ) : (
              <p className="people-roster-announcement">To be announced</p>
            )}
          </div>
        </section>

        <section
          className="people-roster-section"
          aria-labelledby="mentors-title"
        >
          <div className="people-roster-heading">
            <p className="section-kicker">02 / Builders &amp; guides</p>
            <h2 id="mentors-title">Our Mentors</h2>
            <p className="people-roster-intro">
              Meet the builders and guides who will share practical guidance
              with participating teams.
            </p>
          </div>
          <div className="people-grid" id="mentors-grid">
            {mentors.length ? (
              mentors.map((profile) => (
                <PeopleCard
                  key={`${profile.name}-${profile.category}`}
                  profile={profile}
                  includeBio
                />
              ))
            ) : (
              <p className="people-roster-announcement">To be announced</p>
            )}
          </div>
        </section>
      </main>

      <SiteFooter brandHref="/#top" />
    </>
  );
}
