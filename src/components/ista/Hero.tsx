import Image from "next/image";
import Link from "next/link";
import { home } from "@/data/ista";
import { Arrow } from "@/components/icons";

export default function Hero({ locale }: { locale: "en" | "fa" }) {
  const h = home[locale].hero;

  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__left">
          <p className="micro-label">{h.label}</p>
          {locale === "en" && (
            <div className="hero__links">
              {h.links.map((link) => (
                <Link key={link.href} href={link.href} className="hero__link">
                  <span>{link.label}</span>
                  <Arrow />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="hero__copy">
          <span className="hero__dot" aria-hidden="true" />
          <h1 className="hero__title">
            <span className="hero__title-line">
              <span className="hero__gradient">{h.titleTop.gradient}</span> {h.titleTop.rest}
            </span>
            <span className="hero__title-line">{h.titleSecond}</span>
          </h1>

          {h.lead && <p className="hero__lead">{h.lead}</p>}

          {h.reasons && (
            <ul className="hero__reasons">
              {h.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          )}

          <p className="hero__scroll">
            <span className="hero__scroll-line" />
            {h.scroll}
          </p>
        </div>
      </div>

      <div className="hero__band">
        <Image src="/media/ista/band.png" alt="" fill priority sizes="100vw" className="hero__gradient-image" />
        <span className="hero__shine" aria-hidden="true" />
        <div className="hero__band-caption">
          <span>{h.band.index}</span>
          <span>{h.band.caption}</span>
        </div>
      </div>
    </section>
  );
}
