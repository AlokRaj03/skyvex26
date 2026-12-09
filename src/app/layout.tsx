import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { BodyClassManager } from "@/components/BodyClassManager";
import "@/styles/globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SKYVEX '26 — National Startup Hackathon",
  description:
    "SKYVEX '26 national student startup hackathon by the Student Council, TIT Bhopal.",
};

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
};

const INTRO_PREPAINT_SCRIPT = `(() => {
  if (window.location.pathname !== "/") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (window.sessionStorage.getItem("skyvex26-intro-seen") === "true") return;
    window.sessionStorage.setItem("skyvex26-intro-seen", "true");
    document.documentElement.classList.add("opening-intro-pending");
  } catch (error) {
    console.warn("SKYVEX intro skipped because session storage is unavailable.", error);
  }
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <BodyClassManager />
        {children}
      </body>
    </html>
  );
}
