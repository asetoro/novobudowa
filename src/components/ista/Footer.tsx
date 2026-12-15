import Link from "next/link";
import { site } from "@/data/ista";
import { Arrow } from "@/components/icons";

function Instagram() {
  return (
    <svg viewBox="0 0 21 14" aria-hidden="true">
      <rect x="0.5" y="0.5" width="13" height="13" rx="4" fill="none" stroke="currentColor" />
      <circle cx="7" cy="7" r="3" fill="none" stroke="currentColor" />
      <circle cx="11" cy="3" r="0.8" fill="currentColor" />
    </svg>
  );
}

function Facebook() {
  return (
    <svg viewBox="0 0 15 14" aria-hidden="true">
      <path d="M9 14V8h2l.4-2.4H9V4.2c0-.7.2-1.2 1.2-1.2h1.2V.8C11.1.8 10.4.7 9.7.7 8 .7 6.9 1.7 6.9 3.7v1.9H5V8h1.9v6H9Z" fill="currentColor" />
    </svg>
  );
}

function Youtube() {
  return (
    <svg viewBox="0 0 25 14" aria-hidden="true">
      <rect x="0.5" y="0.5" width="24" height="13" rx="4" fill="none" stroke="currentColor" />
      <path d="M10 4.5 16 7l-6 2.5V4.5Z" fill="currentColor" />
    </svg>
  );
}

export default function Footer({ locale }: { locale: "en" | "fa" }) {
  const t = site[locale];
  const f = t.footer;
  const home = locale === "fa" ? "/fa" : "/";
  const contact = locale === "fa" ? "/fa/contact" : "/contact";

  return (
    <footer className="ft">
      <div className="ft__mark" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/ista/footer-mark@2x.png" alt="" width={372} height={398} />
      </div>
      <div className="ft__top">
        <Link href={home} className="ft__brand" aria-label="ISTA">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.logo} alt="ISTA — Mehrazan Mandegar" width={234} height={44} />
        </Link>
        <p className="ft__tagline">{f.tagline}</p>
      </div>

      <div className="ft__cols">
        <div className="ft__col">
          <h3>{f.sitemap}</h3>
          <ul>
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="ft__col">
          <h3>{f.contact}</h3>
          <ul>
            <li>
              <a href={`tel:${t.contact.phone1.replace(/\s/g, "")}`}>{t.contact.phone1}</a>
            </li>
            <li>
              <a href={`tel:${t.contact.phone2.replace(/\s/g, "")}`}>{t.contact.phone2}</a>
            </li>
          </ul>
        </div>
        <div className="ft__col">
          <h3>{f.company}</h3>
          <ul>
            <li>{t.contact.company}</li>
            <li>{t.contact.address}</li>
            <li>{t.contact.postal}</li>
            <li>{t.contact.nationalId}</li>
          </ul>
        </div>
      </div>

      <div className="ft__services">
        <Link href={locale === "fa" ? "/fa/services" : "/services"} className="ft__services-title">
          {f.services}
        </Link>
        <ul className="ft__services-list">
          {t.serviceNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="ft__gradient" aria-hidden="true" />

      <div className="ft__cta">
        <div className="ft__cta-copy">
          <p className="ft__cta-title">{f.ctaTitle}</p>
          <p className="ft__cta-text">{f.ctaText}</p>
        </div>
        <div className="ft__cta-actions">
          <a className="ft__email" href={`mailto:${f.email}`}>
            {f.email}
          </a>
          <Link href={contact} className="pill-btn ft__pill">
            <span>{f.button}</span>
            <Arrow className="pill-btn__arrow" />
          </Link>
        </div>
      </div>

      <div className="ft__legal">
        <div className="ft__socials">
          <span>{f.findUs}</span>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <Facebook />
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
            <Youtube />
          </a>
        </div>
        <p>{f.credit}</p>
      </div>
    </footer>
  );
}
