import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { CoreTeamExperience } from "@/components/CoreTeamExperience";
import "@/styles/core-team.css";

export const metadata: Metadata = {
  title: "Core Team — SKYVEX '26",
  description:
    "Meet the student organizers behind SKYVEX '26 at Technocrats Institute of Technology, Bhopal.",
};

export const viewport: Viewport = {
  themeColor: "#05060F",
};

export default function CoreTeamPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header team-header">
        <div className="site-header-inner">
          <BrandLogo href="/" />
          <Link className="team-return" href="/">
            Back to event <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
      </header>

      <CoreTeamExperience />

      <footer className="team-footer">
        <Link className="team-footer-brand" href="/">
          SKYVEX &apos;26
        </Link>
        <p>
          Organized by the Student Council,
          <br />
          Technocrats Institute of Technology, Bhopal
        </p>
        <a href="mailto:Studentcouncil@technocratsgroup.edu.in">
          Contact the Student Council
        </a>
      </footer>
    </>
  );
}
