import { SKYVEX_DATA } from "@/data/event";

interface RegistrationButtonProps {
  label?: string;
  className?: string;
}

export function RegistrationButton({
  label = "Register now \u2197",
  className = "btn-primary",
}: RegistrationButtonProps) {
  if (SKYVEX_DATA.unstopEventUrl) {
    return (
      <a
        className={className}
        href={SKYVEX_DATA.unstopEventUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-magnetic
      >
        {label}
      </a>
    );
  }

  return (
    <span className={`${className} registration-pending`} aria-disabled="true">
      Registration Opening Soon
    </span>
  );
}
