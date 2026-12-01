"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { works, site, type Work } from "@/content/site";
import { Reveal } from "./Reveal";

export const ENQUIRE_EVENT = "angela:enquire";

function roomVars(w: Work): CSSProperties {
  return { "--room-bg": w.room.bg, "--room-fg": w.room.fg, "--room-accent": w.room.accent, "--room-muted": w.room.muted } as CSSProperties;
}

export function Works() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const items = [...section.querySelectorAll<HTMLElement>("[data-room]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.room));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="works" ref={sectionRef} className="works" style={roomVars(works[active])} aria-labelledby="works-title">
      <header className="works__head wrap" data-room={0}>
        <Reveal className="eyebrow mono">
          <em className="serif">01</em> Selected works <span>({String(works.length).padStart(2, "0")})</span>
        </Reveal>
        <div className="works__head-row">
          <Reveal as="h2" id="works-title" className="display serif" delay={80}>
            Paintings made of <em>moving lines</em>
          </Reveal>
          <Reveal as="p" className="works__intro" delay={160}>
            Every canvas hangs in its own room. Scroll slowly; the walls take on the colour of each painting’s ground.
          </Reveal>
        </div>
      </header>

      {works.map((w, i) => (
        <WorkRoom key={w.slug} work={w} index={i} />
      ))}
    </section>
  );
}

function WorkRoom({ work: w, index: i }: { work: Work; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const figRef = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);

  // On touch screens there is no hover: play the film while it is on screen.
  useEffect(() => {
    if (!w.film || !figRef.current) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => toggle(e.isIntersecting), { threshold: 0.6 });
    io.observe(figRef.current);
    return () => io.disconnect();
  }, [w.film]);

  function toggle(on: boolean) {
    const v = videoRef.current;
    if (!v) return;
    if (on) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  const enquire = () => window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: w.title }));
  const portrait = w.h / w.w > 1.15;

  return (
    <article id={w.slug} className={`room ${i % 2 ? "room--flip" : ""}`} data-room={i} aria-labelledby={`${w.slug}-t`}>
      <div className="room__inner wrap">
        <Reveal
          as="figure"
          className={`room__media ${portrait ? "is-tall" : ""} ${playing ? "is-playing" : ""}`}
          style={{ aspectRatio: `${w.w} / ${w.h}` }}
        >
          <span
            ref={figRef}
            className="room__frame"
            onMouseEnter={w.film ? () => toggle(true) : undefined}
            onMouseLeave={w.film ? () => toggle(false) : undefined}
          >
            <Image src={w.image} alt={`${w.title} by ${site.name}. ${w.medium}, ${w.size}.`} fill sizes="(max-width: 860px) 92vw, 46vw" />
            {w.film && <video ref={videoRef} src={w.film} muted loop playsInline preload="none" aria-hidden="true" />}
          </span>
          <figcaption className="room__badge mono">{w.film ? "Still · hover for film" : "Still"}</figcaption>
        </Reveal>

        <div className="room__text">
          <Reveal className="room__top mono">
            <span>N° {String(i + 1).padStart(2, "0")}</span>
            <span className="pill">{w.tag}</span>
          </Reveal>
          <Reveal as="h3" id={`${w.slug}-t`} className="room__title serif" delay={60}>
            {w.title}
          </Reveal>
          <Reveal as="p" className="room__kicker serif" delay={100}>
            {w.kicker}
          </Reveal>
          <Reveal as="p" className="room__body" delay={140}>
            {w.text}
          </Reveal>
          <Reveal as="dl" className="room__specs" delay={180}>
            <div>
              <dt className="mono">Medium</dt>
              <dd>{w.medium}</dd>
            </div>
            <div>
              <dt className="mono">Size</dt>
              <dd>{w.size}</dd>
            </div>
            <div>
              <dt className="mono">Year</dt>
              <dd>{w.year}</dd>
            </div>
          </Reveal>
          <Reveal className="room__ctas" delay={220}>
            <a href="#commission" className="btn btn--room" onClick={enquire}>
              Enquire about this work <i aria-hidden="true">↗</i>
            </a>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
