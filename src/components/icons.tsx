import type { CSSProperties, SVGProps } from "react";

export function Arrow({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 18 10"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m13.514 1.518 3.354 7.62H.603"
        stroke="currentColor"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Chevron({
  direction = "right",
  className,
}: {
  direction?: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ transform: direction === "left" ? "rotate(180deg)" : undefined }}
    >
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Sun(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function Moon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20.2 14.4A8.4 8.4 0 1 1 9.6 3.8a6.9 6.9 0 0 0 10.6 10.6Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function Close({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Plus({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="currentColor" />
      <path
        d="M7 10v7M7 7.2v.1M11 17v-4.1c0-1.6 1-2.6 2.4-2.6 1.4 0 2.3.9 2.3 2.6V17"
        stroke="var(--peach, #f1c0a1)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
