import Link from "next/link";
import { data } from "@/data/site";
import { Arrow } from "./icons";

export default function Footer() {
  const footer = data.footer;
  const taglineLines = footer.header.split(/\n+/).filter(Boolean);
  const contactLines = footer.contactText.split(/\n+/).filter(Boolean);
  const companyLines = footer.companyText.split(/\n+/).filter(Boolean);
  const bottomLines = footer.bottomText.split(/\n+/).filter(Boolean);

  return (
    <footer className="footer">
      <div className="footer__top">
        <Link href="/" className="footer__brand" aria-label="NOVOBUDOWA">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.site.logo} alt="NOVOBUDOWA" width={237} height={32} />
        </Link>
        <p className="footer__tagline">
          {taglineLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>

      <div className="footer__cols">
        <div>
          <h3 className="footer__heading">{footer.sitemapHeader}</h3>
          <ul className="footer__list">
            {footer.sitemapLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer__heading">{footer.contactHeader}</h3>
          <ul className="footer__list">
            {contactLines.map((line) => (
              <li key={line}>
                <a href={`tel:${line.replace(/\s/g, "")}`}>{line}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer__heading">{footer.companyHeader}</h3>
          <ul className="footer__list footer__list--muted">
            {companyLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__solutions">
        <h3 className="footer__heading">{footer.solutionsHeader}</h3>
        <ul>
          {footer.solutionsLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer__gradient" aria-hidden="true" />

      <div className="footer__bottom">
        <div className="footer__bottom-copy">
          <p className="footer__cta-title">{bottomLines[0]}</p>
          <p className="footer__cta-text">{bottomLines.slice(1).join(" ")}</p>
        </div>
        <div className="footer__bottom-actions">
          <a className="footer__email" href={`mailto:${footer.email}`}>
            {footer.email}
          </a>
          <Link href={footer.buttonLink} className="pill-btn pill-btn--footer">
            <span>{footer.buttonText}</span>
            <Arrow className="pill-btn__arrow" />
          </Link>
        </div>
      </div>

      <div className="footer__legal">
        <div className="footer__socials">
          <span>{footer.findUs}</span>
          {data.site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={social.icon} alt="" />
            </a>
          ))}
        </div>
        <p>{footer.designedAndDeveloped}</p>
      </div>
    </footer>
  );
}
