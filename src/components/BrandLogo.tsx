import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  showMark?: boolean;
}

export function BrandLogo({ href = "/", showMark = false }: BrandLogoProps) {
  const content = showMark ? (
    <>
      <span className="brand-mark" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span>
        <strong>SKYVEX &rsquo;26</strong>
        <small>National Hackathon</small>
      </span>
    </>
  ) : (
    <>
      <strong>SKYVEX &rsquo;26</strong>
      <small>National Hackathon</small>
    </>
  );

  const className = showMark ? "brand brand-subpage" : "brand";

  if (href.startsWith("#")) {
    return (
      <a className={className} href={href}>
        {content}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {content}
    </Link>
  );
}
