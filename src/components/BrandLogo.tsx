import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  href?: string;
}

export function BrandLogo({ href = "/" }: BrandLogoProps) {
  const content = (
    <>
      <Image
        className="brand-logo-image"
        src="/assets/tit-logo.png"
        alt="Technocrats Institute of Technology emblem"
        width={768}
        height={832}
      />
      <span className="brand-copy">
        <strong>SKYVEX &rsquo;26</strong>
        <small>National Hackathon</small>
      </span>
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a className="brand" href={href}>
        {content}
      </a>
    );
  }

  return (
    <Link className="brand" href={href}>
      {content}
    </Link>
  );
}
