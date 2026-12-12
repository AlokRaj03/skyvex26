interface OrbitalPlanetProps {
  variant: "stage" | "track";
  sphereSrc: string;
  bandsSrc: string;
  ringSrc: string;
  moonSrc: string;
}

export function OrbitalPlanet({
  variant,
  sphereSrc,
  bandsSrc,
  ringSrc,
  moonSrc,
}: OrbitalPlanetProps) {
  return (
    <div
      className={variant === "stage" ? "planet-stage" : "planet-track"}
      aria-hidden="true"
    >
      <div className="planet-sphere">
        <img src={sphereSrc} alt="" />
      </div>
      <div className="planet-bands-clip">
        <div className="planet-bands">
          <img src={bandsSrc} alt="" />
        </div>
      </div>
      <div className="planet-ring-wrap">
        <img src={ringSrc} alt="" />
      </div>
      <div className="planet-moon">
        <img src={moonSrc} alt="" />
      </div>
    </div>
  );
}
