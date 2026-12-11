import { Footer, Header } from "./App";
import { campusDate, registrationUrl, shortlistWindow, submissionDeadline } from "./eventData";

const ruleItems = [
  "Write all product code during the 24-hour final. Open-source libraries, frameworks, public APIs, and UI kits are allowed. Old projects, purchased code, and copied code are grounds for disqualification.",
  "Declare any basic starter boilerplate, including authentication starters, at check-in.",
  "Teams own their projects. Sponsors or organizers acquire rights only through a written agreement.",
  "AI coding assistants are allowed. Team members must be able to explain their product and implementation.",
  "Use one public GitHub repository per team and commit at least once every three hours.",
  "Meet the public deployment checkpoint and final submission deadline. Late submissions are ineligible.",
  "Respect fellow participants and event infrastructure. Harassment, plagiarism, cheating, and network tampering are grounds for disqualification.",
];

export default function ParticipantGuide() {
  return (
    <div className="app-content guide-page">
      <Header guide />
      <main className="guide-main" id="main" tabIndex={-1}>
        <section className="guide-hero">
          <p className="eyebrow">SKYVEX '26 · Participant Guide</p>
          <h1>Everything you need<br /><em>to build with confidence.</em></h1>
          <p>
            Eligibility, submissions, judging, rules, fees, and on-campus logistics for
            shortlisted teams.
          </p>
          <div className="guide-hero-actions">
            <a className="register-button" href={registrationUrl} target="_blank" rel="noopener noreferrer">
              Register on Unstop <span aria-hidden="true">↗</span>
            </a>
            <a className="secondary-button" href="../index.html">Back to event</a>
          </div>
          <div className="guide-date-strip">
            <span>Round 1 deadline <strong>{submissionDeadline}</strong></span>
            <span>Shortlist <strong>{shortlistWindow}</strong></span>
            <span>Campus final <strong>{campusDate}</strong></span>
          </div>
        </section>

        <nav className="guide-toc" aria-label="Participant guide sections">
          <a href="#eligibility">Eligibility</a>
          <a href="#submissions">Submissions</a>
          <a href="#judging">Judging</a>
          <a href="#rules">Rules</a>
          <a href="#fees">Fees &amp; refunds</a>
          <a href="#logistics">Campus logistics</a>
        </nav>

        <section className="guide-section" id="eligibility">
          <div className="guide-section-heading">
            <p className="eyebrow">01 / Who can join</p>
            <h2>Eligibility &amp; teams</h2>
          </div>
          <div className="guide-info-grid">
            <article><small>Who</small><p>Full-time undergraduate or postgraduate students at recognized Indian institutions.</p></article>
            <article><small>Team size</small><p>3–4 members. Cross-college teams are welcome; each participant may join one team.</p></article>
            <article><small>Round 2 attendance</small><p>All members of a shortlisted team must attend the full on-campus round.</p></article>
            <article><small>Team changes</small><p>Written organizer approval is required for any member changes after shortlisting.</p></article>
          </div>
        </section>

        <section className="guide-section" id="submissions">
          <div className="guide-section-heading">
            <p className="eyebrow">02 / What to submit</p>
            <h2>Two rounds.<br /><em>Two submissions.</em></h2>
          </div>
          <div className="guide-round-grid">
            <article className="guide-card">
              <span className="round-index">ROUND 01 · ONLINE · FREE</span>
              <h3>Pitch deck</h3>
              <p>Submit one PPTX or PDF pitch deck per team by <strong>{submissionDeadline}</strong>.</p>
              <p>Explain the problem, target users, proposed solution, and why it matters. The shortlist announcement window is <strong>{shortlistWindow}</strong>.</p>
            </article>
            <article className="guide-card guide-card--highlight">
              <span className="round-index">ROUND 02 · 24 HOURS · TIT BHOPAL</span>
              <h3>Working solution</h3>
              <ul>
                <li>Public GitHub repository with a README</li>
                <li>Live public MVP or accessible app build</li>
                <li>Pitch deck of up to 8 slides</li>
                <li>Demo video of up to 2 minutes</li>
              </ul>
              <p>Campus date: <strong>{campusDate}</strong>. Participation fee: <strong>₹350 per shortlisted participant.</strong></p>
            </article>
          </div>
          <p className="guide-note">
            Judges visit teams during the expo. The top 10 teams give a 5-minute pitch with a
            live demo, followed by 3 minutes of Q&amp;A.
          </p>
        </section>

        <section className="guide-section" id="judging">
          <div className="guide-section-heading">
            <p className="eyebrow">03 / Evaluation</p>
            <h2>Judging format</h2>
          </div>
          <div className="judging-grid">
            {[
              "Working product",
              "Problem–solution fit",
              "Business model and first-user strategy",
              "Technical quality",
              "Pitch and live demo",
              "Innovation",
            ].map((criterion) => <span key={criterion}>{criterion}</span>)}
          </div>
          <p className="guide-note">
            Organizers share scoring weights with shortlisted teams before Round 2. Judges’
            decisions are final.
          </p>
        </section>

        <section className="guide-section" id="rules">
          <div className="guide-section-heading">
            <p className="eyebrow">04 / Fair play</p>
            <h2>Event rules</h2>
          </div>
          <ol className="guide-rule-list">
            {ruleItems.map((rule) => <li key={rule}>{rule}</li>)}
          </ol>
          <p className="guide-note">
            Participants must carry a college ID and a government-issued photo ID for check-in.
          </p>
        </section>

        <section className="guide-section" id="fees">
          <div className="guide-section-heading">
            <p className="eyebrow">05 / Fees &amp; cancellations</p>
            <h2>Clear before you confirm.</h2>
          </div>
          <div className="guide-info-grid guide-info-grid--fees">
            <article><small>Round 1</small><p>Free online elimination.</p></article>
            <article><small>Round 2</small><p>₹350 per shortlisted participant, covering meals, participant kit, and campus arrangements.</p></article>
            <article><small>Refund policy</small><p>The Round 2 fee is non-refundable unless organizers cancel the event.</p></article>
          </div>
        </section>

        <section className="guide-section" id="logistics">
          <div className="guide-section-heading">
            <p className="eyebrow">06 / On campus</p>
            <h2>Logistics, safety<br /><em>&amp; packing list.</em></h2>
          </div>
          <div className="guide-info-grid">
            <article><small>Venue</small><p>Technocrats Institute of Technology, Bhopal, Madhya Pradesh. The campus date is {campusDate.toLowerCase()}.</p></article>
            <article><small>Provided on campus</small><p>Wi-Fi and power at team tables, meals, tea and coffee, midnight snacks, participant kits, and badges.</p></article>
            <article><small>Rest &amp; safety</small><p>Designated rest areas, a separate supervised rest area for women, female coordinators, security staff, CCTV, first-aid desk, and a doctor on call. An on-site helpline and confidential complaint handling are available.</p></article>
            <article><small>Accommodation</small><p>Accommodation details will be shared with shortlisted teams.</p></article>
          </div>
          <div className="packing-list">
            <h3>What to bring</h3>
            <ul>
              <li>Laptop, charger, and extension board</li>
              <li>College ID and government photo ID</li>
              <li>Warm clothes and a blanket</li>
              <li>Toiletries and a water bottle</li>
              <li>Personal medicines</li>
              <li>Backup mobile data</li>
            </ul>
          </div>
        </section>
      </main>
      <Footer guide />
    </div>
  );
}
