import type { Metadata, Viewport } from "next";
import { Inter, Sora, Space_Grotesk } from "next/font/google";
import "locomotive-scroll/dist/locomotive-scroll.css";
import { BodyClassManager } from "@/components/BodyClassManager";
import { MissionCursor } from "@/components/MissionCursor";
import { SmoothScrollManager } from "@/components/SmoothScrollManager";
import "@/styles/globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-sora",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SKYVEX '26 — National Startup Hackathon",
  description:
    "SKYVEX '26 national student startup hackathon by the Student Council, TIT Bhopal.",
};

export const viewport: Viewport = {
  themeColor: "#05060F",
};

const INTRO_PREPAINT_SCRIPT = `(() => {
  if (window.location.pathname !== "/") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("opening-intro-pending");
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <BodyClassManager />
        <MissionCursor />
        <SmoothScrollManager />
        {children}
      </body>
    </html>
  );
}
