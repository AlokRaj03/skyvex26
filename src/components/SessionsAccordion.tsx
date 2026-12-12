"use client";

import { useState } from "react";

const SESSIONS = [
  {
    num: "01",
    title: "Free online masterclass for registrants",
    desc: "Finding a problem, interviewing users, and preparing a Round 1 submission.",
  },
  {
    num: "02",
    title: "Bootcamp 1 — Build an MVP",
    desc: "Scope, stack selection, authentication, databases, test-mode payments, and responsible use of AI coding tools.",
  },
  {
    num: "03",
    title: "Bootcamp 2 — Deploy and go live",
    desc: "Hosting, domains, environment variables, basic security, and analytics.",
  },
  {
    num: "04",
    title: "Bootcamp 3 — Pitch the product",
    desc: "Demo flow, pricing, business model, pitch structure, and judges\u2019 questions.",
  },
  {
    num: "05",
    title: "On campus",
    desc: "Shipping clinic, two mentor rounds, founder fireside chat, pitch clinic, office hours, and pitch desk.",
  },
] as const;

export function SessionsAccordion() {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({
    "01": true,
    "02": true,
    "03": true,
    "04": true,
    "05": true,
  });

  function toggle(num: string) {
    setOpenMap((prev) => ({ ...prev, [num]: !prev[num] }));
  }

  return (
    <div className="sessions-block">
      <h3 className="sessions-heading">Sessions &amp; mentors</h3>
      {SESSIONS.map((session) => {
        const isOpen = Boolean(openMap[session.num]);
        const answerId = `session-desc-${session.num}`;
        return (
          <div key={session.num} className="session-row">
            <button
              type="button"
              className="session-trigger"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => toggle(session.num)}
            >
              <span className="session-num">{session.num}</span>
              <span className="session-content">
                <span className="session-title">{session.title}</span>
                {isOpen ? (
                  <span id={answerId} className="session-desc">
                    {session.desc}
                  </span>
                ) : null}
              </span>
              <span className="session-toggle-icon" aria-hidden="true">
                {isOpen ? "\u2212" : "+"}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
