import Image from "next/image";
import { about } from "@/data/ista/about";

export default function AboutPage({ locale }: { locale: "en" | "fa" }) {
  const c = about[locale];

  return (
    <div className="ap">
      <section className="ap-hero">
        <div className="ap-hero__media">
          <Image src="/media/ista/band.png" alt="" fill priority sizes="100vw" className="ap-hero__image" />
          <div className="ap-hero__inner">
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1 className="ap-hero__word">{c.hero.word}</h1>
            <p className="ap-hero__caption">{c.hero.caption}</p>
          </div>
        </div>
      </section>

      <section className="ap-intro">
        <p className="eyebrow">{c.intro.eyebrow}</p>
        <div className="ap-intro__grid">
          <h2 className="ap-title ap-title--intro">{c.intro.title}</h2>
          <p className="ap-body">{c.intro.text}</p>
          <p className="ap-meta">{c.intro.meta}</p>
        </div>
      </section>

      <section className="ap-history">
        <p className="eyebrow">{c.history.eyebrow}</p>
        <h2 className="ap-title">{c.history.title}</h2>
        <div className="ap-cols ap-cols--2">
          {c.history.paragraphs.map((p) => (
            <p className="ap-body" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
        </div>

        <dl className="ap-reg">
          {c.registration.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ap-stats">
        <ul>
          {c.stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
        <p className="ap-stats__note">{c.statsNote}</p>
      </section>

      <section className="ap-principles">
        <p className="eyebrow">{c.principles.eyebrow}</p>
        <h2 className="ap-title">{c.principles.title}</h2>
        <div className="ap-cols ap-cols--3">
          {c.principles.columns.map((col) => (
            <div key={col.label}>
              <h3 className="ap-label">{col.label}</h3>
              <p className="ap-body">{col.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ap-light">
        <div className="ap-licences">
          <p className="eyebrow">{c.licences.eyebrow}</p>
          <h2 className="ap-title">{c.licences.title}</h2>
          <div className="ap-cols ap-cols--2 ap-licences__grid">
            {c.licences.items.map((item) => (
              <div key={item.label}>
                <h3 className="ap-sublabel">{item.label}</h3>
                <p className="ap-body">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="ap-leadership">
          <div className="ap-leadership__head">
            <div>
              <p className="eyebrow">{c.leadership.eyebrow}</p>
              <h2 className="ap-title">{c.leadership.title}</h2>
            </div>
            <p className="ap-body ap-leadership__note">{c.leadership.note}</p>
          </div>

          <ul className="ap-people">
            {c.leadership.people.map((person) => (
              <li key={person.name} className="ap-person">
                <span className="ap-person__num">{person.number}</span>
                <span className="ap-person__initials">{person.initials}</span>
                <strong>{person.name}</strong>
                <span className="ap-person__role">{person.role}</span>
                <span className="ap-person__dept">{person.dept}</span>
              </li>
            ))}
          </ul>

          <p className="ap-footnote">{c.leadership.footnote}</p>
        </div>
      </section>
    </div>
  );
}
