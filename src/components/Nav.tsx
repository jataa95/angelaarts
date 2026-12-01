"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="nav__logo" aria-label={`${site.name}, back to top`}>
          {site.first} <em>{site.last}</em>
        </a>
        <span className="nav__role">Figurative painter · {site.place}</span>
        <button className="nav__menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
      </header>

      <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav className="menu__list" aria-label="Sections">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} style={{ "--i": i } as React.CSSProperties}>
              <span className="mono">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu__aside">
          <p className="menu__motto">{site.motto}</p>
          <a href={site.instagram.href} target="_blank" rel="noreferrer">
            Instagram · @{site.instagram.handle}
          </a>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </div>
      </div>
    </>
  );
}
