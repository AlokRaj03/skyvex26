const ASTRONAUT_PARTS = [
  { className: "astro-part astro-life-support", src: "/figma/48a83.svg" },
  { className: "astro-part astro-far-arm", src: "/figma/4f0f5.svg" },
  { className: "astro-part astro-extended-leg", src: "/figma/a9355.svg" },
  { className: "astro-part astro-bent-leg", src: "/figma/0db63.svg" },
  { className: "astro-part astro-torso", src: "/figma/dc77a.svg" },
  { className: "astro-part astro-helmet", src: "/figma/29a0c.svg" },
  { className: "astro-part astro-laptop", src: "/figma/8cfca.svg" },
  { className: "astro-part astro-near-arm", src: "/figma/33db4.svg" },
] as const;

export function AstronautFigure() {
  return (
    <div className="astronaut-canvas" aria-hidden="true">
      {ASTRONAUT_PARTS.map((part) => (
        <span key={part.className} className={part.className}>
          <img src={part.src} alt="" />
        </span>
      ))}
    </div>
  );
}
