import { SKYVEX_DATA } from "@/data/event";

interface RegistrationButtonProps {
  label?: string;
}

export function RegistrationButton({
  label = "Register Now",
}: RegistrationButtonProps) {
  if (SKYVEX_DATA.unstopEventUrl) {
    return (
      <a
        className="button"
        href={SKYVEX_DATA.unstopEventUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
    );
  }

  return (
    <span className="button registration-pending" aria-disabled="true">
      Registration Opening Soon
    </span>
  );
}
