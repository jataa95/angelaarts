"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site, works } from "@/content/site";

const MIN_MS = 2400;
const MAX_MS = 6000;
const STAGES = ["Ground", "Gesture", "Swirl", "Glow"];
/** paintings that flicker through the arch; the last one matches the hero arch */
const FRAMES = ["blue-becoming", "gathered-strands", "silent-resonance", "the-body-remembers", "at-ease-with-fire"]
  .map((s) => works.find((w) => w.slug === s)!)
  .filter(Boolean);

type Phase = "loading" | "complete" | "leaving" | "done";

/**
 * Intro, once per session: a single swirl line draws itself with the load progress,
 * Angela's paintings flicker through an arched window, and her process words tick by.
 * At 100% the arch settles on At Ease with Fire (the same canvas the hero opens on),
 * then the whole sheet lifts away and the hero animations start underneath.
 * An inline <head> script adds `html.preloading`; without JS nothing is ever hidden.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const loaded = useRef(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("preloading")) {
      const t = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(t);
    }
    const onLoad = () => (loaded.current = true);
    if (document.readyState === "complete") loaded.current = true;
    else window.addEventListener("load", onLoad, { once: true });

    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();
    let raf = 0;
    let shown = 0;
    const step = (now: number) => {
      const t = now - start;
      const ready = (loaded.current && t > MIN_MS) || t > MAX_MS;
      const target = ready ? 1 : Math.min(0.92, (t / MIN_MS) * 0.92);
      shown += (target - shown) * (ready ? 0.12 : 0.06);
      if (ready && shown > 0.996) shown = 1;
      setProgress(shown);
      if (shown < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      setPhase("complete");
      timers.push(setTimeout(() => setPhase("leaving"), 900));
      timers.push(
        setTimeout(() => {
          html.classList.remove("preloading");
          try {
            sessionStorage.setItem("angela-intro", "1");
          } catch {}
        }, 1250),
      );
      timers.push(setTimeout(() => setPhase("done"), 2400));
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "done") return null;

  const pct = Math.round(progress * 100);
  const stage = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));
  const frame = phase === "loading" ? Math.min(FRAMES.length - 2, Math.floor(progress * (FRAMES.length - 1))) : FRAMES.length - 1;

  return (
    <div className={`preloader is-${phase}`} aria-hidden="true" style={{ "--p": progress } as CSSProperties}>
      <div className="preloader__sheet" />

      <svg className="preloader__swirl" viewBox="0 0 1460 560" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pl-g" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--cobalt)" />
            <stop offset=".35" stopColor="var(--lilac)" />
            <stop offset=".6" stopColor="var(--blush)" />
            <stop offset=".8" stopColor="var(--ember)" />
            <stop offset="1" stopColor="var(--marigold)" />
          </linearGradient>
        </defs>
        <path
          pathLength={1}
          stroke="url(#pl-g)"
          d="M-20 330 C 120 300 160 150 300 190 S 420 420 560 360 S 600 120 730 130 S 860 330 800 380 S 680 280 780 200 S 980 110 1060 230 S 1120 430 1240 380 S 1360 170 1480 230"
        />
      </svg>

      <div className="preloader__center">
        <p className="preloader__name serif">
          <span className="preloader__first">
            {site.first.split("").map((c, i) => (
              <b key={i} style={{ "--i": i } as CSSProperties}>
                {c}
              </b>
            ))}
          </span>
          <span className="preloader__arch">
            {FRAMES.map((w, i) => (
              <span key={w.slug} className={`preloader__frame ${i === frame ? "is-on" : ""}`}>
                <Image src={w.image} alt="" fill sizes="220px" priority={i === 0 || i === FRAMES.length - 1} />
              </span>
            ))}
          </span>
          <em className="preloader__last">
            {site.last.split("").map((c, i) => (
              <b key={i} style={{ "--i": i + 6 } as CSSProperties}>
                {c}
              </b>
            ))}
          </em>
        </p>
      </div>

      <div className="preloader__foot">
        <div className="preloader__stages mono">
          {STAGES.map((s, i) => (
            <span key={s} className={i === stage ? "is-active" : i < stage ? "is-past" : ""}>
              <i>0{i + 1}</i>
              {s}
            </span>
          ))}
        </div>
        <p className="preloader__count serif">
          {String(pct).padStart(3, "0")}
          <small className="mono">%</small>
        </p>
      </div>
      <div className="preloader__bar">
        <span />
      </div>
    </div>
  );
}
