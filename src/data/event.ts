export interface TimelineMilestone {
  milestone: string;
  date: string;
  detail: string;
}

export interface Award {
  place: string;
  amount: string;
}

export interface EventData {
  unstopEventUrl: string;
  eventName: string;
  descriptor: string;
  prizePool: string;
  officialPrizePartner: string;
  officialRegistrationPlatform: string;
  organizer: string;
  venue: string;
  contactEmail: string;
  timeline: TimelineMilestone[];
  awards: Award[];
  specialRecognitions: string[];
  themes: [string, string][];
  schedule: {
    arrival: string;
    build: string;
    pitch: string;
  };
  faqs: [string, string][];
}

export const SKYVEX_DATA: EventData = {
  unstopEventUrl: "https://unstop.com/p/skyvex26-technocrats-institute-of-technology-1839159",
  eventName: "SKYVEX '26",
  descriptor: "National Startup Hackathon",
  prizePool: "₹1,00,000",
  officialPrizePartner: "Coding Thinker",
  officialRegistrationPlatform: "Unstop",
  organizer: "Student Council, Technocrats Institute of Technology, Bhopal (M.P.)",
  venue: "Technocrats Institute of Technology, Bhopal, Madhya Pradesh",
  contactEmail: "Studentcouncil@technocratsgroup.edu.in",
  timeline: [
    {
      milestone: "Registration",
      date: "Open now",
      detail: "Register your team through the official Unstop listing.",
    },
    {
      milestone: "Online elimination submission",
      date: "28 December 2026",
      detail: "Submit one PPTX or PDF pitch deck.",
    },
    {
      milestone: "Shortlist announcement",
      date: "3–5 January 2027 · tentative",
      detail: "The confirmed announcement date will be shared with participants.",
    },
    {
      milestone: "24-hour offline hackathon",
      date: "To be announced",
      detail: "On campus at Technocrats Institute of Technology, Bhopal.",
    },
  ],
  awards: [
    { place: "Winner", amount: "₹50,000" },
    { place: "1st Runner-up", amount: "₹25,000" },
    { place: "2nd Runner-up", amount: "₹11,000" },
  ],
  specialRecognitions: [
    "Best Bharat-first Product",
    "Best Women-led Team",
    "Best First-time Team",
  ],
  themes: [
    [
      "HealthTech & Accessibility",
      "Build for more accessible care, assistive tools, inclusive services, and healthier communities.",
    ],
    [
      "Agriculture, Food & Rural Enterprise",
      "Improve farming, food systems, market access, and services for rural communities.",
    ],
    [
      "ClimateTech, Energy & Smart Cities",
      "Create practical solutions for climate resilience, clean energy, and better-run cities.",
    ],
    [
      "Digital Trust, Finance & Governance",
      "Make digital services, financial tools, and civic systems safer and easier to use.",
    ],
    [
      "Education, Industry & Inclusive Commerce",
      "Expand access to learning, workplace opportunity, and inclusive local commerce.",
    ],
  ],
  schedule: {
    arrival: "Outstation arrival, accommodation check-in, dinner, and informal meetup.",
    build:
      "Participant check-in, breakfast, team setup, inauguration, rules briefing, build kickoff, mentor-led scoping, lunch, shipping clinic, first mentor round, judges’ progress checkpoint, dinner, founder fireside chat, and midnight snacks.",
    pitch:
      "Second mentor round, overnight refreshments and rest, pitch clinic, public deployment checkpoint, breakfast, code freeze and submission, expo, lunch, top-10 pitches, judges’ deliberation, awards, and departures.",
  },
  faqs: [
    [
      "Who is eligible?",
      "Full-time UG or PG students at recognized Indian institutions can participate.",
    ],
    [
      "What is the team size?",
      "Teams must have 3–4 members. Cross-college teams are welcome.",
    ],
    [
      "What do teams submit?",
      "For online elimination, submit one PPTX or PDF pitch deck. Shortlisted teams build and demo a working solution during the 24-hour offline hackathon.",
    ],
  ],
};
