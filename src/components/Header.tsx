"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { data } from "@/data/site";
import { Arrow, Close, Moon, Sun } from "./icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem("nb-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.dataset.theme = stored;
    }
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    window.dispatchEvent(new CustomEvent("nb:menu", { detail: open }));
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("nb-theme", next);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Link
          href="/"
          className="brand"
          aria-label="NOVOBUDOWA — strona główna"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.site.logo}
            alt="NOVOBUDOWA"
            width={237}
            height={32}
            className="brand__logo"
          />
        </Link>

        <div className="header__right">
          <button
            type="button"
            className="menu-trigger"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>

          <Link href="/kontakt" className="pill-btn">
            <span>skonsultuj projekt</span>
            <Arrow className="pill-btn__arrow" />
          </Link>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Włącz jasny motyw" : "Włącz ciemny motyw"
            }
          >
            <Sun className="theme-toggle__sun" />
            <Moon className="theme-toggle__moon" />
          </button>

          <div className="lang-switch" aria-label="Język strony">
            <span>en</span>
            <span className="is-active">pl</span>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        className={`menu-panel ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="menu-panel__bar">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.site.logo}
              alt="NOVOBUDOWA"
              width={237}
              height={32}
              className="brand__logo"
            />
          </Link>
          <button
            type="button"
            className="menu-panel__close"
            onClick={() => setOpen(false)}
          >
            zamknij
            <Close />
          </button>
        </div>

        <div className="menu-panel__body">
          <div className="menu-panel__main">
            <nav className="menu-panel__nav" aria-label="Menu główne">
              {data.nav.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="menu-panel__link"
                  onClick={() => setOpen(false)}
                >
                  <span className="menu-panel__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                  <Arrow className="menu-panel__arrow" />
                </Link>
              ))}
            </nav>

            <div className="menu-panel__contact">
              <div>
                <span className="micro-label">telefon</span>
                <a href={`tel:${data.site.phone1.replace(/\s/g, "")}`}>
                  {data.site.phone1}
                </a>
                <a href={`tel:${data.site.phone2.replace(/\s/g, "")}`}>
                  {data.site.phone2}
                </a>
              </div>
              <div>
                <span className="micro-label">napisz</span>
                <a href={`mailto:${data.site.email}`}>{data.site.email}</a>
              </div>
              <div className="menu-panel__socials">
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
            </div>
          </div>

          <aside className="menu-panel__aside">
            <span className="micro-label">rozwiązania</span>
            <ul>
              {data.solutions.map((solution) => (
                <li key={solution.slug}>
                  <Link
                    href={`/rozwiazania/${solution.slug}`}
                    onClick={() => setOpen(false)}
                  >
                    {solution.name}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="menu-panel__preview">
              <Image
                src={data.site.gradient}
                alt=""
                fill
                sizes="(max-width: 900px) 100vw, 30vw"
              />
            </div>
            <p className="menu-panel__address">
              {data.site.company}
              <br />
              {data.site.address}
              <br />
              {data.site.nip}
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
