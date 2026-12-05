"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { data } from "@/data/site";
import { Arrow, Chevron } from "./icons";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = data.testimonials.length;
  const current = data.testimonials[index];

  useEffect(() => {
    const onTestimonial = (event: Event) => {
      const next = (event as CustomEvent<number>).detail;
      if (typeof next === "number") {
        setIndex(Math.max(0, Math.min(total - 1, next)));
      }
    };
    window.addEventListener("nb:testimonial", onTestimonial);
    return () => window.removeEventListener("nb:testimonial", onTestimonial);
  }, [total]);

  const move = (direction: -1 | 1) =>
    setIndex((value) => (value + direction + total) % total);

  return (
    <section className="testimonials" id="opinie">
      <div className="testimonials__head">
        <div>
          <p className="eyebrow">opinie klientów</p>
          <h2 className="testimonials__title">
            Inwestorzy
            <br />o nas
          </h2>
        </div>

        <div className="testimonials__tools">
          <span className="testimonials__counter">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <div className="testimonials__arrows">
            <button
              type="button"
              aria-label="Poprzednia opinia"
              onClick={() => move(-1)}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-label="Następna opinia"
              onClick={() => move(1)}
            >
              <Chevron />
            </button>
          </div>
        </div>
      </div>

      <div className="testimonials-pin">
        <div className="testimonials__viewport">
          <article className="testimonial" key={current.author}>
            <div className="testimonial__body">
              <span className="testimonial__mark" aria-hidden="true" />
              <blockquote className="testimonial__quote">
                {current.quote}
              </blockquote>
              <a
                className="testimonial__google"
                href={current.google}
                target="_blank"
                rel="noreferrer"
              >
                Zobacz całą opinię w Google!
              </a>

              <div className="testimonial__meta">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="testimonial__pictogram"
                  src="/media/icon-invisible.svg"
                  alt=""
                />
                <div>
                  <strong>{current.author}</strong>
                  <p>{current.solutions.join(" \\ ")}</p>
                </div>
              </div>
            </div>

            <div className="testimonial__media">
              <Image
                src={current.image}
                alt={`Realizacja: ${current.project ?? current.author}`}
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                className="testimonial__image"
              />
            </div>
          </article>

          <div className="testimonials__scrollbar" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>

      <div className="testimonials__foot">
        <div className="testimonials__dots" role="tablist" aria-label="Opinie">
          {data.testimonials.map((testimonial, dotIndex) => (
            <button
              key={testimonial.author}
              type="button"
              role="tab"
              aria-selected={dotIndex === index}
              aria-label={`Opinia ${testimonial.author}`}
              className={dotIndex === index ? "is-active" : ""}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>

        <div className="testimonials__join">
          <p>Dołącz do grona naszych klientów</p>
          <Link href="/kontakt" className="pill-btn pill-btn--dark">
            <span>skonsultuj projekt</span>
            <Arrow className="pill-btn__arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
