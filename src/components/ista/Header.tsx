"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/ista";
import { Arrow, Close, Moon, Sun } from "@/components/icons";

export default function Header({ locale }: { locale: "en" | "fa" }) {
  const t = site[locale];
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

  const home = locale === "fa" ? "/fa" : "/";
  const pathname = usePathname();
  const other = locale === "fa" ? pathname.replace(/^\/fa/, "") || "/" : `/fa${pathname === "/" ? "" : pathname}`;
  const isHome = pathname === "/" || pathname === "/fa" || pathname === "/fa/";

  return (
    <>
      <header
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${isHome ? "site-header--hero" : ""}`}
      >
        <Link href={home} className="brand" aria-label="ISTA — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={t.logo} alt="ISTA" width={t.lang === "fa" ? 136 : 138} height={26} className="brand__logo" />
        </Link>

        <div className="header__right">
          <button
            type="button"
            className="menu-trigger"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            {t.menu}
          </button>

          <Link href={locale === "fa" ? "/fa/contact" : "/contact"} className="pill-btn">
            <span>{t.consult}</span>
            <Arrow className="pill-btn__arrow" />
          </Link>

          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={t.themeLabel}>
            {theme === "dark" ? <Sun className="theme-toggle__sun" /> : <Moon className="theme-toggle__moon" />}
          </button>

          <div className="lang-switch" aria-label="Language">
            {locale === "fa" ? (
              <>
                <Link href={pathname} className="is-active">
                  FA
                </Link>
                <span aria-hidden="true">/</span>
                <Link href={other}>EN</Link>
              </>
            ) : (
              <>
                <Link href={pathname} className="is-active">
                  EN
                </Link>
                <span aria-hidden="true">/</span>
                <Link href={other}>FA</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="menu-panel__bar">
          <Link href={home} className="brand" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.logo} alt="ISTA" width={237} height={32} className="brand__logo" />
          </Link>
          <button type="button" className="menu-panel__close" onClick={() => setOpen(false)}>
            {t.close}
            <Close />
          </button>
        </div>

        <div className="menu-panel__body">
          <div className="menu-panel__main">
            <nav className="menu-panel__nav" aria-label="Main menu">
              {t.nav.map((item, index) => (
                <Link key={item.href} href={item.href} className="menu-panel__link" onClick={() => setOpen(false)}>
                  <span className="menu-panel__index">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                  <Arrow className="menu-panel__arrow" />
                </Link>
              ))}
            </nav>

            <div className="menu-panel__contact">
              <div>
                <span className="micro-label">tel</span>
                <a href={`tel:${t.contact.phone1.replace(/\s/g, "")}`}>{t.contact.phone1}</a>
                <a href={`tel:${t.contact.phone2.replace(/\s/g, "")}`}>{t.contact.phone2}</a>
              </div>
              <div>
                <span className="micro-label">mail</span>
                <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
              </div>
            </div>
          </div>

          <aside className="menu-panel__aside">
            <span className="micro-label">{t.lang === "fa" ? "خدمات" : "services"}</span>
            <ul>
              {t.serviceNav.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} onClick={() => setOpen(false)}>
                    {service.label}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="menu-panel__preview">
              <Image src="/media/ista/band.png" alt="" fill sizes="(max-width: 900px) 100vw, 30vw" />
            </div>
            <p className="menu-panel__address">
              {t.contact.company}
              <br />
              {t.contact.address}
              <br />
              {t.contact.postal}
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}
