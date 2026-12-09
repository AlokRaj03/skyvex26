import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { OpeningIntro } from "@/components/OpeningIntro";
import { PartnerShowcase } from "@/components/PartnerShowcase";
import { PeopleCarousel } from "@/components/PeopleCarousel";
import { RegistrationButton } from "@/components/RegistrationButton";
import { ScheduleTabs } from "@/components/ScheduleTabs";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VenueCarousel } from "@/components/VenueCarousel";
import { SKYVEX_DATA } from "@/data/event";
import { SKYVEX_PARTNERS } from "@/data/partners";
import "@/styles/people.css";

export default function HomePage() {
  const prizePartner = SKYVEX_PARTNERS.find(
    (partner) => partner.id === "coding-thinker"
  );
  const prizePartnerName =
    prizePartner?.name ?? SKYVEX_DATA.officialPrizePartner;
  const prizePartnerLogo =
    prizePartner?.logo || "/assets/coding-thinker-logo.png";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <OpeningIntro />
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section id="top" className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-copy">
            <p className="eyebrow">
              <span></span> Bhopal · National student startup hackathon
            </p>
            <h1>
              <span>SKYVEX &apos;26</span>
              <strong>
                National Startup
                <br />
                Hackathon.
              </strong>
            </h1>
            <p className="hero-lede">
              24-hour offline hackathon · Teams of 3–4 · TIT Bhopal. Turn a real
              problem into a working solution and pitch it to judges.
            </p>
            <div className="hero-actions">
              <span data-registration-slot>
                <RegistrationButton />
              </span>
              <a className="button button-secondary" href="#themes">
                Explore Tracks
              </a>
            </div>
            <p className="hero-round">
              <b>Online elimination</b> · Submit one PPTX or PDF pitch deck
            </p>
          </div>
          <div className="hero-art">
            <div className="hero-graphic" aria-hidden="true">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="hero-symbol">
                <span>S</span>
                <i>26</i>
              </div>
            </div>
            <div className="deadline-card">
              <small>Submission deadline</small>
              <strong>28 DEC &apos;26</strong>
              <span>Submission time to be announced</span>
            </div>
          </div>
          <aside className="prize-banner">
            <span>Prize pool</span>
            <strong>₹1,00,000</strong>
            <p>
              Official Prize Partner:{" "}
              <b data-prize-partner-name>{prizePartnerName}</b>
            </p>
          </aside>
        </section>

        <section className="figures" aria-label="Event figures">
          <div>
            <strong>24 hours</strong>
            <span>offline hackathon</span>
          </div>
          <div>
            <strong>3–4</strong>
            <span>members per team</span>
          </div>
          <div>
            <strong>5</strong>
            <span>innovation tracks</span>
          </div>
          <div>
            <strong>Free</strong>
            <span>online elimination</span>
          </div>
          <div>
            <strong>₹1 lakh</strong>
            <span>total prize pool</span>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="kicker">01 / About</p>
            <h2>
              Build for users.
              <br />
              <em>Launch for real.</em>
            </h2>
          </div>
          <div className="about-layout">
            <p className="lead">
              Teams choose their own problem, gather evidence from potential
              users, and develop a public MVP with a business model.
            </p>
            <p>
              The event welcomes first-time hackathon participants and students
              from engineering and other UG or PG programs.
            </p>
          </div>
          <div className="stage-list">
            <article>
              <span>01</span>
              <div>
                <small>Stage</small>
                <h3>Online ideation</h3>
                <p>
                  Choose a theme, identify a target user, validate the problem,
                  and submit the idea.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <small>Stage</small>
                <h3>Online founder bootcamp</h3>
                <p>
                  Shortlisted teams learn how to scope, deploy, and pitch an
                  MVP.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <small>Stage</small>
                <h3>On-campus MVP build</h3>
                <p>
                  Build and deploy the product during a 24-hour sprint with
                  mentors.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <small>Stage</small>
                <h3>Expo and pitch</h3>
                <p>
                  Demonstrate the product to judges. The top 10 teams advance to
                  the final pitch.
                </p>
              </div>
            </article>
            <article>
              <span>05</span>
              <div>
                <small>Optional stage</small>
                <h3>Launch phase</h3>
                <p>
                  Selected teams receive further mentoring and a Demo Day
                  opportunity at TIT. Dates will be announced.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="judges-and-mentors"
          className="section people-preview-section"
          aria-labelledby="people-preview-title"
        >
          <div className="section-heading">
            <p className="kicker">Learn from builders</p>
            <h2 id="people-preview-title">
              Meet Our
              <br />
              <em>Judges &amp; Mentors</em>
            </h2>
          </div>
          <p className="section-lead">
            Meet the experienced builders and guides who will help shape the
            SKYVEX &apos;26 experience.
          </p>
          <PeopleCarousel />
          <Link className="button people-view-all" href="/judges-and-mentors">
            View All Judges &amp; Mentors <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section id="themes" className="section section-dark">
          <div className="section-heading">
            <p className="kicker">02 / Tracks</p>
            <h2>
              Choose your
              <br />
              <em>track.</em>
            </h2>
          </div>
          <p className="section-lead">
            Pick a track, find a problem worth solving, and shape a solution
            around real users. The full problem statement catalogue will be
            announced soon.
          </p>
          <div id="theme-grid" className="theme-grid">
            {SKYVEX_DATA.themes.map(([title, description], index) => (
              <article key={title} className="theme-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="track-note">
            Bring your own idea within one of these five tracks. The complete
            problem statement catalogue is coming soon.
          </p>
          <div className="recognitions">
            <p className="kicker">Special recognitions</p>
            <div id="recognition-list">
              {SKYVEX_DATA.specialRecognitions.map((item) => (
                <strong key={item}>{item}</strong>
              ))}
            </div>
            <p className="micro">
              Cash values and sponsor challenge tracks to be confirmed.
            </p>
          </div>
        </section>

        <section id="timeline" className="section">
          <div className="section-heading">
            <p className="kicker">03 / Timeline</p>
            <h2>
              Dates to
              <br />
              <em>know.</em>
            </h2>
          </div>
          <div className="timeline-list" id="timeline-list">
            {SKYVEX_DATA.timeline.map((row, index) => (
              <article key={row.milestone} className="timeline-card">
                <span className="timeline-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{row.milestone}</h3>
                  <strong>{row.date}</strong>
                  <p>{row.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="timeline-note">
            Submission deadline has a confirmed date only. Exact times will use
            IST once announced.
          </p>
        </section>

        <section id="rounds" className="section rounds-section">
          <div className="section-heading">
            <p className="kicker">04 / Rounds</p>
            <h2>
              Two rounds.
              <br />
              <em>One launch.</em>
            </h2>
          </div>
          <div className="round-grid">
            <article className="round-card">
              <div className="round-number">01</div>
              <p className="round-meta">Online elimination · Free entry</p>
              <h3>Online Elimination</h3>
              <p className="round-date">
                Submission deadline · 28 December 2026
              </p>
              <p>
                Teams submit <b>one PPTX or PDF pitch deck</b> that explains the
                problem, target users, proposed solution, and why it matters.
              </p>
              <p>
                Judges shortlist teams based on problem clarity, user
                understanding, solution potential, and the team’s ability to
                build.
              </p>
              <strong className="round-result">Up to 100 teams advance</strong>
            </article>
            <article className="round-card lime-card">
              <div className="round-number">02</div>
              <p className="round-meta">
                24-hour offline hackathon · TIT Bhopal
              </p>
              <h3>Build &amp; Demo</h3>
              <p className="round-date">On-campus date · To be announced</p>
              <p>
                Shortlisted teams get a problem statement and{" "}
                <b>24 hours to build and demo a working solution</b> at TIT
                Bhopal.
              </p>
              <h4>Build, ship, and pitch</h4>
              <ul>
                <li>Develop a working MVP for the given problem</li>
                <li>
                  Deploy a public product or provide an accessible app build
                </li>
                <li>Demonstrate the core user workflow</li>
                <li>Explain the business model and first-user strategy</li>
              </ul>
              <strong className="round-result">
                ₹350 per shortlisted participant
              </strong>
            </article>
          </div>
          <div className="submission-box">
            <h3>Round 2 final submission</h3>
            <div>
              <article>
                <small>Source code</small>
                <b>Public GitHub repository with README</b>
              </article>
              <article>
                <small>Working product</small>
                <b>Live public MVP or accessible app build</b>
              </article>
              <article>
                <small>Pitch deck</small>
                <b>Up to 8 slides</b>
              </article>
              <article>
                <small>Demo video</small>
                <b>Up to 2 minutes</b>
              </article>
            </div>
            <p>
              Judges visit every team during the expo.{" "}
              <b>
                The top 10 teams give a 5-minute pitch with a live demo,
                followed by 3 minutes of Q&amp;A.
              </b>
            </p>
          </div>
        </section>

        <section id="schedule" className="section">
          <div className="section-heading">
            <p className="kicker">05 / Schedule</p>
            <h2>
              On-campus
              <br />
              <em>Schedule</em>
            </h2>
          </div>
          <p className="announce">
            Round 2 dates and detailed timings will be announced.
          </p>
          <ScheduleTabs />
          <div className="reference-times">
            <b>Organizer reference values</b>
            <span>Public deployment · 6:00 AM</span>
            <span>Code freeze · 10:30 AM</span>
            <small>Final day; exact revised times await confirmation.</small>
          </div>
          <h3 className="subhead">Sessions &amp; Mentors</h3>
          <div className="session-list">
            <article>
              <span>01</span>
              <div>
                <h4>Free online masterclass for registrants</h4>
                <p>
                  Finding a problem, interviewing users, and preparing a Round 1
                  submission.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h4>Bootcamp 1 — Build an MVP</h4>
                <p>
                  Scope, stack selection, authentication, databases, test-mode
                  payments, and responsible use of AI coding tools.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h4>Bootcamp 2 — Deploy and go live</h4>
                <p>
                  Hosting, domains, environment variables, basic security, and
                  analytics.
                </p>
              </div>
            </article>
            <article>
              <span>04</span>
              <div>
                <h4>Bootcamp 3 — Pitch the product</h4>
                <p>
                  Demo flow, pricing, business model, pitch structure, and
                  judges’ questions.
                </p>
              </div>
            </article>
            <article>
              <span>05</span>
              <div>
                <h4>On campus</h4>
                <p>
                  Shipping clinic, two mentor rounds, founder fireside chat,
                  pitch clinic, office hours, and pitch desk.
                </p>
              </div>
            </article>
          </div>
          <p className="micro">
            Speaker, mentor, and judge names will be announced after
            confirmation.
          </p>
        </section>

        <section id="guidelines" className="section section-dark">
          <div className="section-heading">
            <p className="kicker">06 / Rules</p>
            <h2>
              Judging,
              <br />
              <em>rules &amp; eligibility.</em>
            </h2>
          </div>
          <div className="criteria-grid">
            <span>Working product</span>
            <span>Problem–solution fit</span>
            <span>Business model and first-user strategy</span>
            <span>Technical quality</span>
            <span>Pitch and live demo</span>
            <span>Innovation</span>
          </div>
          <p className="micro">
            Organizers share scoring weights with shortlisted teams before Round
            2. Judges’ decisions are final.
          </p>
          <div className="rules-layout">
            <ol className="rule-list">
              <li>
                Write all product code during the 24-hour final. Open-source
                libraries, frameworks, public APIs, and UI kits are allowed. Old
                projects, purchased code, and copied code are grounds for
                disqualification.
              </li>
              <li>
                Declare any basic starter boilerplate, including authentication
                starters, at check-in.
              </li>
              <li>
                Teams own their projects. Sponsors or organizers acquire rights
                only through written agreement.
              </li>
              <li>
                AI coding assistants are allowed. Team members must be able to
                explain their product and implementation.
              </li>
              <li>
                Use one public GitHub repository per team and commit at least
                once every three hours.
              </li>
              <li>
                Meet the public deployment checkpoint and final submission
                deadline. Late submissions are ineligible.
              </li>
              <li>
                Bring laptops, chargers, and extension boards. Campus Wi-Fi is
                provided. Teams should carry backup mobile data.
              </li>
              <li>
                Respect fellow participants and event infrastructure.
                Harassment, plagiarism, cheating, and network tampering are
                grounds for disqualification.
              </li>
            </ol>
            <aside className="rulebook">
              <small>Official rulebook</small>
              <strong>Full rulebook coming soon</strong>
            </aside>
          </div>
          <h3 className="subhead">Eligibility &amp; fees</h3>
          <div className="table-wrap">
            <table>
              <tbody>
                <tr>
                  <th>Participants</th>
                  <td>
                    Full-time UG or PG students at recognized Indian
                    institutions.
                  </td>
                </tr>
                <tr>
                  <th>Team size</th>
                  <td>
                    3–4 members. Cross-college teams are welcome. Each
                    participant may join one team.
                  </td>
                </tr>
                <tr>
                  <th>Final attendance</th>
                  <td>
                    All members of shortlisted teams must attend the entire
                    on-campus round.
                  </td>
                </tr>
                <tr>
                  <th>Member changes</th>
                  <td>
                    Written organizer approval is required after shortlisting.
                  </td>
                </tr>
                <tr>
                  <th>Identification</th>
                  <td>Carry a college ID and government-issued photo ID.</td>
                </tr>
                <tr>
                  <th>Round 1</th>
                  <td>Free.</td>
                </tr>
                <tr>
                  <th>Round 2</th>
                  <td>
                    ₹350 per shortlisted participant, covering meals,
                    participant kit, and campus arrangements.
                  </td>
                </tr>
                <tr>
                  <th>Refunds</th>
                  <td>Non-refundable unless organizers cancel the event.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="entry-sequence">
            <span>Register on Unstop</span>
            <i>→</i>
            <span>Submit your idea</span>
            <i>→</i>
            <span>Check the shortlist</span>
            <i>→</i>
            <span>Confirm your seat</span>
            <i>→</i>
            <span>Build on campus</span>
          </div>
        </section>

        <section
          id="prizes"
          className="section rewards-section"
          aria-labelledby="rewards-title"
        >
          <div className="section-heading rewards-heading">
            <p className="kicker">07 / Rewards</p>
            <h2 id="rewards-title">
              ₹1,00,000
              <br />
              <em>prize pool.</em>
            </h2>
          </div>
          <div className="rewards-grid">
            <div id="award-list" className="rewards-awards">
              {SKYVEX_DATA.awards.map((award) => (
                <article key={award.place} className="reward-card">
                  <small>{award.place}</small>
                  <strong>{award.amount}</strong>
                </article>
              ))}
            </div>
            <aside className="partner-card rewards-partner-card">
              <small>Official Prize Partner</small>
              <img
                className="partner-logo"
                data-prize-partner-logo
                src={prizePartnerLogo}
                alt={prizePartnerName}
              />
              <hr />
              <small>Official Registration Platform</small>
              <strong>Unstop</strong>
            </aside>
          </div>
          <p className="pool-note">
            The published podium amounts total ₹86,000. The remaining ₹14,000
            has no announced allocation.
          </p>
        </section>

        <PartnerShowcase />

        <section id="venue" className="section venue-section">
          <div className="section-heading">
            <p className="kicker">08 / Venue</p>
            <h2>
              Meet at TIT.
              <br />
              <em>Bhopal.</em>
            </h2>
          </div>
          <div className="venue-layout">
            <VenueCarousel />
            <div>
              <h3>
                Technocrats Institute of Technology, Bhopal, Madhya Pradesh
              </h3>
              <p>
                Organizing body:{" "}
                <b>
                  Student Council, Technocrats Institute of Technology, Bhopal
                  (M.P.)
                </b>
              </p>
              <div className="facility-grid">
                <article>
                  <h4>At the venue</h4>
                  <p>
                    Wi-Fi and power at team tables, meals, tea and coffee,
                    midnight snacks, participant kits, and badges.
                  </p>
                </article>
                <article>
                  <h4>Rest &amp; safety</h4>
                  <p>
                    Designated rest areas, separate supervised rest area for
                    women, female coordinators, security staff, CCTV, first-aid
                    desk, and a doctor on call. On-site helpline and
                    confidential complaint handling.
                  </p>
                </article>
                <article>
                  <h4>Outstation stay</h4>
                  <p>
                    Accommodation details will be shared with shortlisted teams.
                  </p>
                </article>
                <article>
                  <h4>What to bring</h4>
                  <p>
                    Laptop and charger, extension board, college ID, government
                    photo ID, warm clothes and blanket, toiletries, water
                    bottle, and personal medicines.
                  </p>
                </article>
              </div>
            </div>
          </div>
          <div className="coordinators">
            <p>Core Team</p>
            <strong>Alok Raj</strong>
            <span>B.Tech CSE, V Semester</span>
            <a href="mailto:Studentcouncil@technocratsgroup.edu.in">
              Studentcouncil@technocratsgroup.edu.in
            </a>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="section-heading">
            <p className="kicker">09 / FAQ</p>
            <h2>
              Questions,
              <br />
              <em>answered.</em>
            </h2>
          </div>
          <FaqAccordion />
          <a className="faq-more" href="#guidelines">
            See full eligibility &amp; rules <span aria-hidden="true">→</span>
          </a>
        </section>

        <section className="closing">
          <p className="kicker">Your idea starts here</p>
          <h2>
            Bring a problem
            <br />
            <em>worth solving.</em>
          </h2>
          <span data-registration-slot>
            <RegistrationButton />
          </span>
          <small id="registration-status">
            {SKYVEX_DATA.unstopEventUrl
              ? "Team registration is open on Unstop."
              : "Registrations opening soon on Unstop"}
          </small>
        </section>
      </main>

      <SiteFooter brandHref="#top" />
    </>
  );
}
