import { AstronautFigure } from "@/components/AstronautFigure";

export function HeroStage() {
  return (
    <div className="earth-orbit-stage">
      <img
        className="earth-horizon-img"
        src="/figma/be594.svg"
        alt="Curved Earth horizon silhouetted against deep space"
      />

      <div className="orbital-satellite" aria-hidden="true">
        <img src="/figma/d1656.svg" alt="" />
      </div>

      <div className="astronaut-wrapper" aria-hidden="true">
        <AstronautFigure />
      </div>

      <div className="flight-coordinates">
        <p className="flight-coordinates-label">
          SUBMISSION DEADLINE &nbsp; / &nbsp; LAUNCH WINDOW
        </p>
        <p className="flight-coordinates-date">28 Dec &rsquo;26</p>
        <p className="flight-coordinates-note">Exact time to be announced · IST</p>
      </div>

      <div className="orbital-pill orbital-pill--countdown">
        <span className="beacon-dot" aria-hidden="true" />
        <span>19 DAYS LEFT · 9 DEC</span>
      </div>

      <div className="orbital-pill orbital-pill--stat1">
        <span className="beacon-dot" aria-hidden="true" />
        <span>24 HOURS</span>
      </div>

      <div className="orbital-pill orbital-pill--stat2">
        <span className="beacon-dot" aria-hidden="true" />
        <span>3–4 PER TEAM</span>
      </div>

      <div className="orbital-pill orbital-pill--stat3">
        <span className="beacon-dot" aria-hidden="true" />
        <span>5 TRACKS</span>
      </div>
    </div>
  );
}
