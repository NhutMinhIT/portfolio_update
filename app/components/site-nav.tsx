"use client";

import { useEffect, useRef, useState } from "react";
import { content as allContent, otherLang, type Content } from "../data/content";
import { profile } from "../data/shared";
import { ArrowRight, Close, Menu } from "./icons";
import { Logo } from "./logo";

/**
 * The sticky bar: the logo, five section words in the middle, the language and the main action on the
 * right. Under 980px the words move into a full-screen sheet. motion.tsx marks the word of the section
 * in view (data-active) and the bar once the page has scrolled (is-scrolled).
 */
export function SiteNav({ content }: { content: Content }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const other = allContent[otherLang(content.lang)];

  useEffect(() => {
    document.body.classList.toggle("nav-locked", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 981px)");
    const onWide = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.classList.remove("nav-locked");
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  const links = [
    { href: "#education", label: content.nav.education },
    { href: "#research", label: content.nav.research },
    { href: "#about", label: content.nav.about },
    { href: "#experience", label: content.nav.experience },
    { href: "#moments", label: content.nav.moments },
  ];
  const mailto = `mailto:${profile.email}`;

  return (
    <header className={open ? "nav is-open" : "nav"} data-nav data-intro="nav">
      <div className="container nav__bar">
        <Logo />
        <nav className="nav__links" aria-label={content.nav.menu}>
          {links.map((link) => (
            <a key={link.href} className="nav__link" href={link.href} data-nav-link={link.href.slice(1)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <a
            className="lang-link"
            href={other.path}
            hrefLang={other.htmlLang}
            lang={other.htmlLang}
            aria-label={content.nav.switchLanguage}
          >
            {content.nav.switchLanguageShort}
          </a>
          <a className="btn btn--primary btn--sm" href={mailto}>
            {content.primaryAction}
          </a>
        </div>
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? content.nav.close : content.nav.menu}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
      <div
        className="nav__sheet"
        id="nav-sheet"
        onClick={(event) => {
          if ((event.target as Element).closest("a[href]")) setOpen(false);
        }}
      >
        {links.map((link) => (
          <a key={link.href} className="nav__sheet-link" href={link.href} tabIndex={open ? 0 : -1}>
            {link.label}
          </a>
        ))}
        <div className="nav__sheet-actions">
          <a className="btn btn--primary" href={mailto} tabIndex={open ? 0 : -1}>
            {content.primaryAction}
            <ArrowRight />
          </a>
          <a
            className="lang-link"
            href={other.path}
            hrefLang={other.htmlLang}
            lang={other.htmlLang}
            tabIndex={open ? 0 : -1}
            style={{ justifyContent: "center" }}
          >
            {content.nav.switchLanguage}
          </a>
        </div>
      </div>
    </header>
  );
}
