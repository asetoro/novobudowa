"use client";

import { useEffect, useState } from "react";
import { data } from "@/data/site";

const categories = [
  { id: "necessary", label: "Wymagane", locked: true },
  { id: "marketing", label: "Marketingowe", locked: false },
  { id: "analytics", label: "Analityczne", locked: false },
];

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem("nb-cookies")) {
      const timer = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    window.localStorage.setItem("nb-cookies", "all");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="cookies" aria-label="Polityka cookies">
      <h2 className="cookies__title">{data.cookies.header}</h2>
      <p className="cookies__text">{data.cookies.description}</p>

      {config && (
        <div className="cookies__config">
          {categories.map((category) => (
            <label key={category.id} className="cookies__option">
              <input
                type="checkbox"
                defaultChecked
                disabled={category.locked}
              />
              <span>{category.label}</span>
              {category.locked && <em>zawsze aktywne</em>}
            </label>
          ))}
        </div>
      )}

      <div className="cookies__actions">
        <button
          type="button"
          className="cookies__btn"
          onClick={() => {
            if (config) {
              acceptAll();
            } else {
              setConfig(true);
            }
          }}
        >
          <span className="cookies__bar" />
          <span>
            {config
              ? data.cookies.acceptSelectedButton
              : data.cookies.configButton}
          </span>
        </button>
        <button type="button" className="cookies__btn" onClick={acceptAll}>
          <span className="cookies__bar" />
          <span>{data.cookies.acceptAllButton}</span>
        </button>
      </div>
    </aside>
  );
}
