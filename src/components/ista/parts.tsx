import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/icons";

export type Locale = "en" | "fa";

export function BandHero({
  word,
  caption,
  eyebrow,
  size = "sm",
  image = "/media/ista/band.png",
  asHeading = true,
}: {
  word: string;
  caption?: string;
  eyebrow?: string;
  size?: "sm" | "md" | "lg" | "xl";
  image?: string;
  asHeading?: boolean;
}) {
  return (
    <section className={`ip-hero ip-hero--${size}`}>
      <div className="ip-hero__band">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="(max-width: 900px) 100vw, 94vw"
          className="ip-hero__image"
        />
        <div className="ip-hero__overlay">
          {eyebrow && <p className="ip-hero__eyebrow">{eyebrow}</p>}
          {asHeading ? (
            <h1 className="ip-hero__word">{word}</h1>
          ) : (
            <p className="ip-hero__word" aria-hidden="true">
              {word}
            </p>
          )}
          {caption && <p className="ip-hero__caption">{caption}</p>}
        </div>
      </div>
    </section>
  );
}

export function Intro({
  label,
  title,
  lead,
  meta,
  compact = false,
}: {
  label: string;
  title: string;
  lead: string;
  meta: string;
  compact?: boolean;
}) {
  return (
    <section className={`ip-intro ${compact ? "ip-intro--compact" : ""}`}>
      <p className="eyebrow ip-intro__label">{label}</p>
      <h2 className="ip-intro__title">{title}</h2>
      <div className="ip-intro__row">
        <p className="ip-intro__lead">{lead}</p>
        <p className="ip-intro__meta">{meta}</p>
      </div>
    </section>
  );
}

export function PeachCta({ title, link, href }: { title: string; link: string; href: string }) {
  return (
    <section className="ip-cta">
      <div className="ip-cta__inner">
        <h2 className="ip-cta__title">{title}</h2>
        <Link href={href} className="ip-cta__link">
          <span>{link}</span>
          <Arrow className="ip-cta__arrow" />
        </Link>
      </div>
    </section>
  );
}

export function RowList({
  rows,
  hrefFor,
}: {
  rows: readonly { number: string; title: string; text: string; meta: string }[];
  hrefFor?: (title: string, index: number) => string | undefined;
}) {
  return (
    <ul className="ip-rows">
      {rows.map((row, index) => {
        const inner = (
          <>
            <span className="ip-row__num">{row.number}</span>
            <span className="ip-row__title">{row.title}</span>
            <span className="ip-row__desc">{row.text}</span>
            <span className="ip-row__meta">{row.meta}</span>
          </>
        );
        const href = hrefFor?.(row.title, index);
        return (
          <li className="ip-row" key={row.number || row.title}>
            {href ? (
              <Link href={href} className="ip-row__link">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Blocks({
  blocks,
}: {
  blocks: readonly { number: string; title: string; text: string }[];
}) {
  return (
    <ol className="ip-blocks">
      {blocks.map((block) => (
        <li className="ip-block" key={block.number + block.title}>
          <span className="ip-block__num">{block.number}</span>
          <h3 className="ip-block__title">{block.title}</h3>
          <p className="ip-block__text">{block.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function MediaTriptych({ label }: { label?: string }) {
  return (
    <div className="ip-media">
      {[0, 1, 2].map((i) => (
        <figure className={`ip-media__item ip-media__item--${i + 1}`} key={i}>
          <span className="ip-media__tag">{label ?? ""}</span>
        </figure>
      ))}
    </div>
  );
}

export function FactStrip({ facts }: { facts: readonly { label: string; value: string }[] }) {
  return (
    <dl className="ip-facts" style={{ ["--cols" as string]: facts.length }}>
      {facts.map((fact) => (
        <div key={fact.label + fact.value}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PageNote({ children }: { children: ReactNode }) {
  return <p className="ip-note">{children}</p>;
}

export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={`${line}-${i}`} className="ip-line">
          {line}
        </span>
      ))}
    </>
  );
}
