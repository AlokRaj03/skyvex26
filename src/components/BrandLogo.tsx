import Link from "next/link";

interface BrandLogoProps {
  href?: string;
}

export function BrandLogo({ href = "/" }: BrandLogoProps) {
  const content = (
    <>
      <span className="brand-mark" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span>
        <strong>SKYVEX &apos;26</strong>
        <small>National Hackathon</small>
      </span>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a className="brand" href={href} aria-label="SKYVEX '26 home">
        {content}
      </a>
    );
  }

  return (
    <Link className="brand" href={href} aria-label="SKYVEX '26 home">
      {content}
    </Link>
  );
}
