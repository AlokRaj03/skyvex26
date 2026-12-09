export interface Partner {
  id: string;
  name: string;
  logo: string;
  category: string;
  description: string;
  website: string;
  featured: boolean;
  order: number;
}

export const SKYVEX_PARTNER_CATEGORIES: string[] = [
  "Sponsored By",
  "Advertisement Partners",
  "Platform Partners",
  "Food Partners",
  "Goodies Partners",
  "Technology Partners",
  "Community Partners",
  "Media Partners",
  "Other Partners",
];

export const SKYVEX_PARTNERS: Partner[] = [
  {
    id: "coding-thinker",
    name: "Coding Thinker",
    logo: "/assets/coding-thinker-logo.webp",
    category: "Sponsored By",
    description:
      "Official Prize Partner, supporting student innovation and startup building at SKYVEX '26.",
    website: "",
    featured: true,
    order: 1,
  },
  {
    id: "accman-group",
    name: "ACCMAN Group of Institutions",
    logo: "/assets/accman-group-logo.jpeg",
    category: "Advertisement Partners",
    description: "Advertisement Partner for SKYVEX '26.",
    website: "",
    featured: true,
    order: 2,
  },
  {
    id: "unstop",
    name: "Unstop",
    logo: "",
    category: "Platform Partners",
    description: "Official registration platform for SKYVEX '26.",
    website: "https://unstop.com/p/skyvex26-technocrats-institute-of-technology-1839159",
    featured: true,
    order: 3,
  },
];
