import Image from "next/image";
import type { ReactNode } from "react";
import { data } from "@/data/site";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-hero__title">{title}</h1>
        {description && <p className="page-hero__description">{description}</p>}
        {children}
      </div>
      <div className="page-hero__band" aria-hidden="true">
        <Image
          src={data.site.gradient}
          alt=""
          fill
          priority
          sizes="100vw"
          className="page-hero__gradient"
        />
      </div>
    </section>
  );
}
