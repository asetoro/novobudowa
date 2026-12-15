import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { content } from "@/data/ista/content";
import type { Locale } from "./parts";

const base = (locale: Locale) => (locale === "fa" ? "/fa" : "");

function SocialIcon({ kind }: { kind: string }) {
  const label = kind.toLowerCase();
  return (
    <span className={`ct-social__badge ct-social__badge--${label}`} aria-hidden="true">
      {kind.slice(0, 2)}
    </span>
  );
}

export default function ContactPage({ locale }: { locale: Locale }) {
  const c = content[locale].contact;

  return (
    <div className="ip ct">
      <section className="ct-hero">
        <div className="ct-hero__band">
          <Image src="/media/ista/band.png" alt="" fill priority sizes="100vw" className="ct-hero__image" />
          <div className="ct-hero__inner">
            <h1 className="ct-hero__word">{c.word}</h1>
          </div>
        </div>
      </section>

      <section className="ct-form">
        <div className="ct-form__intro">
          <p className="eyebrow ct-label">{c.eyebrow}</p>
          <h2 className="ct-form__title">{c.title}</h2>
          <p className="ct-form__text">{c.intro}</p>
        </div>

        <form className="ct-form__panel">
          <div className="ct-field">
            <input type="text" name="name" placeholder={c.fields[0]} aria-label={c.fields[0]} required />
          </div>
          <div className="ct-field">
            <input type="email" name="email" placeholder={c.fields[1]} aria-label={c.fields[1]} required />
          </div>
          <div className="ct-field">
            <input type="tel" name="phone" placeholder={c.fields[2]} aria-label={c.fields[2]} />
          </div>
          <div className="ct-field">
            <input type="text" name="location" placeholder={c.fields[3]} aria-label={c.fields[3]} required />
          </div>
          <div className="ct-field ct-field--message">
            <textarea name="message" rows={3} placeholder={c.fields[4]} aria-label={c.fields[4]} required />
            <span className="ct-field__note">{c.note}</span>
          </div>
          <p className="ct-form__hint">{c.formHint}</p>

          <div className="ct-attach">
            <p className="ct-attach__note">{c.attachNote}</p>
            <a className="ct-attach__link" href={`mailto:${content[locale].contact.footer.mail}`}>
              {c.attach}
            </a>
            <p className="ct-attach__small">{c.attachSmall}</p>
          </div>

          <label className="ct-consent">
            <input type="checkbox" name="consent" />
            <span>{c.consent}</span>
          </label>

          <button type="submit" className="ct-submit">
            <span>{c.submit}</span>
            <Arrow />
          </button>
        </form>
      </section>

      <section className="ct-showroom">
        <p className="eyebrow ct-showroom__label">{c.showroom.label}</p>
        <p className="ct-showroom__small">{c.showroom.lines[0]}</p>
        <p className="ct-showroom__big">{c.showroom.lines[1]}</p>
        <p className="ct-showroom__big">{c.showroom.lines[2]}</p>
        <p className="ct-showroom__contacts">{c.showroom.contacts}</p>
        <span className="ct-showroom__line" aria-hidden="true" />
        <p className="ct-showroom__emails">{c.showroom.emails}</p>
        <p className="ct-showroom__address">{c.showroom.address}</p>
      </section>

      <section className="ct-team">
        <p className="eyebrow ct-label ct-team__label">{c.teamLabel}</p>

        <div className="ct-founders">
          <p className="ct-founders__word">{c.foundersWord}</p>
          <ul className="ct-founders__people">
            {c.founders.map((person, i) => (
              <li className={`ct-founder ct-founder--${i + 1}`} key={person.name}>
                <span className="ct-founder__accent" aria-hidden="true" />
                <span className="ct-founder__photo" aria-hidden="true" />
                <span className="ct-founder__name">{person.name}</span>
                <span className="ct-founder__role">{person.role}</span>
                <span className="ct-founder__mail">{person.mail}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="ct-marquee" aria-hidden="true">
          {c.marquee}
        </p>

        <ul className="ct-members">
          {c.members.map((member) => (
            <li className="ct-member" key={member.name}>
              <span className="ct-member__photo" aria-hidden="true" />
              <span className="ct-member__name">{member.name}</span>
              <span className="ct-member__role">{member.role}</span>
              <span className="ct-member__rule" aria-hidden="true" />
              <span className="ct-member__mail">{member.mail}</span>
              <span className="ct-member__phone">{member.phone}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="ct-map">
        <p className="eyebrow ct-label">{c.map.label}</p>
        <div className="ct-map__grid">
          <div className="ct-map__card">
            <p className="ct-map__card-label">{c.map.cardLabel}</p>
            <p className="ct-map__address">{c.map.address}</p>
            <span className="ct-map__rule" aria-hidden="true" />
            <p className="ct-map__meta-label">{c.map.phoneLabel}</p>
            <p className="ct-map__meta">{c.map.phone}</p>
            <p className="ct-map__meta-label">{c.map.mailLabel}</p>
            <p className="ct-map__meta">{c.map.mail}</p>
            <p className="ct-map__hours">{c.map.hours}</p>
            <a className="ct-map__link" href="https://www.google.com/maps/search/?api=1&query=Ziba+Street+Shariati+Tehran" target="_blank" rel="noreferrer">
              <span>{c.map.link}</span>
              <Arrow />
            </a>
          </div>

          <div className="ct-map__canvas">
            <iframe
              title={c.map.city}
              src="https://www.google.com/maps?q=Ziba+St,+Shariati+St,+Tehran,+Iran&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="ct-map__iframe"
            />
          </div>
        </div>
      </section>

      <section className="ct-tour">
        <Image src="/media/ista/band.png" alt="" fill sizes="100vw" className="ct-tour__image" />
        <div className="ct-tour__inner">
          <p className="eyebrow ct-label ct-tour__label">{c.tour.label}</p>
          <p className="ct-tour__word">{c.tour.words[0]}</p>
          <p className="ct-tour__word ct-tour__word--2">{c.tour.words[1]}</p>
          <span className="ct-tour__play" aria-hidden="true">
            ▶
          </span>
        </div>
      </section>

      <section className="ct-faq">
        <div className="ct-faq__head">
          <p className="eyebrow ct-label">{c.faq.label}</p>
          <h2 className="ct-faq__title">{c.faq.title}</h2>
        </div>
        <ol className="ct-faq__list">
          {c.faq.items.map((item) => (
            <li className="ct-faq__item" key={item.number}>
              <details open>
                <summary className="ct-faq__q-row">
                  <span className="ct-faq__num">{item.number}</span>
                  <span className="ct-faq__q">{item.question}</span>
                  <span className="ct-faq__plus" aria-hidden="true">+</span>
                </summary>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <section className="ct-social">
        <p className="eyebrow ct-label">{c.social.label}</p>
        <h2 className="ct-social__title">{c.social.title}</h2>
        <div className="ct-social__texts">
          {c.social.texts.map((text) => (
            <p className="ct-social__text" key={text.slice(0, 32)}>
              {text}
            </p>
          ))}
        </div>
        <div className="ct-social__handles">
          {c.social.handles.map((handle) => (
            <a
              className="ct-social__handle"
              key={handle}
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <span className="ct-social__name">
                <SocialIcon kind={handle} />
                {handle}
              </span>
              <Arrow />
            </a>
          ))}
        </div>
      </section>

      <section className="ct-check">
        <p className="eyebrow ct-label">{c.check.label}</p>
        <div className="ct-check__grid">
          <Link href={`${base(locale)}/about`} className="ct-check__link">
            <span>{c.check.others[0]}</span>
            <Arrow />
            <span className="ct-check__grad" aria-hidden="true" />
          </Link>
          <Link href={`${base(locale)}/projects`} className="ct-check__link">
            <span>{c.check.others[1]}</span>
            <Arrow />
            <span className="ct-check__grad" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <footer className="ct-footer">
        <div className="ft__mark" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/ista/footer-mark@2x.png" alt="" width={372} height={398} />
        </div>
        <div className="ct-footer__grid">
          <div>
            <h3>{c.footer.labels[0]}</h3>
            <p className="ct-footer__strong">{c.footer.phones}</p>
            <p className="ct-footer__strong">{c.footer.mail}</p>
          </div>
          <div>
            <h3>{c.footer.labels[1]}</h3>
            <p className="ct-footer__strong">{c.footer.company}</p>
            <p>{c.footer.address}</p>
            <p className="ct-footer__muted">{c.footer.tin}</p>
          </div>
          <div>
            <h3>{c.footer.labels[2]}</h3>
            <ul>
              {c.footer.solutions.map((item) => (
                <li key={item}>
                  <Link href={`${base(locale)}/services/index`}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{c.footer.labels[3]}</h3>
            <ul>
              {c.footer.socials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <span className="ct-footer__rule" aria-hidden="true" />
        <div className="ct-footer__bottom">
          <p>{c.footer.copyright}</p>
          <p>{c.footer.legal}</p>
        </div>
      </footer>
    </div>
  );
}
