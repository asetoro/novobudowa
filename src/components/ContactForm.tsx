"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./icons";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="contact-form">
        <p className="form-success">
          Dziękujemy za wiadomość. Skontaktujemy się z Tobą w ciągu jednego dnia
          roboczego, aby omówić szczegóły projektu.
        </p>
        <button
          type="button"
          className="cookies__btn"
          style={{ color: "var(--ink)" }}
          onClick={() => setSent(false)}
        >
          <span className="cookies__bar" style={{ background: "var(--ink)" }} />
          <span>wyślij kolejną wiadomość</span>
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="name">imię i nazwisko</label>
        <input id="name" name="name" type="text" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="email">e-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>
      <div className="field">
        <label htmlFor="phone">telefon (opcjonalnie)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="message">czego dotyczy projekt?</label>
        <textarea id="message" name="message" required />
      </div>
      <label className="cookies__option" style={{ color: "var(--ink)" }}>
        <input type="checkbox" required />
        <span>
          Wyrażam zgodę na przetwarzanie moich danych w celu odpowiedzi na
          zapytanie.
        </span>
      </label>
      <p className="form-note">
        Formularz demonstracyjny — wiadomość nie jest wysyłana na serwer.
      </p>
      <button
        type="submit"
        className="glink"
        style={{ marginTop: 4, alignItems: "flex-start" }}
      >
        <span className="glink__bar" />
        <span className="glink__row">
          wyślij wiadomość
          <Arrow className="glink__arrow" />
        </span>
      </button>
    </form>
  );
}
