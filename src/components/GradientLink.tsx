import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./icons";

export default function GradientLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`glink ${className}`}>
      <span className="glink__bar" aria-hidden="true" />
      <span className="glink__row">
        {children}
        <Arrow className="glink__arrow" />
      </span>
    </Link>
  );
}
