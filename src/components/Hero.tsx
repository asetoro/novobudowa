import Image from "next/image";
import Link from "next/link";
import { data } from "@/data/site";
import { Arrow } from "./icons";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__left">
          <p className="micro-label">okna kraków · est. 2008</p>
          <div className="hero__links">
            <Link href="/realizacje" className="hero__link">
              <span>otwórz galerię</span>
              <Arrow />
            </Link>
            <Link href="/realizacje" className="hero__link">
              <span>przejdź do realizacji</span>
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="hero__copy">
          <span className="hero__dot" aria-hidden="true" />
          <h1 className="hero__title">
            <span className="hero__title-line">
              <span className="hero__gradient">Niemożliwe</span> okna
            </span>
            <span className="hero__title-line">w najlepszy możliwy sposób</span>
          </h1>
          <p className="hero__scroll">
            <span className="hero__scroll-line" />
            przesuń
          </p>
        </div>
      </div>

      <div className="hero__band">
        <Image
          src={data.site.gradient}
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero__gradient-image"
        />
        <span className="hero__shine" aria-hidden="true" />
        <div className="hero__band-caption">
          <span>01</span>
          <span>architektura · światło · precyzja</span>
        </div>
      </div>
    </section>
  );
}
