"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { details, works, site } from "@/content/site";
import { Reveal } from "./Reveal";

const ZOOM = 2.6;

export function UpClose() {
  const subject = works.find((w) => w.slug === "gathered-strands")!;
  const box = useRef<HTMLDivElement>(null);
  const [lens, setLens] = useState({ x: 50, y: 45, on: false });

  function move(clientX: number, clientY: number) {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const x = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - r.top) / r.height) * 100));
    setLens({ x, y, on: true });
  }

  return (
    <section id="closer" className="closer" aria-labelledby="closer-title">
      <div className="wrap">
        <Reveal className="eyebrow mono">
          <em className="serif">02</em> Up close
        </Reveal>
        <div className="closer__head">
          <Reveal as="h2" id="closer-title" className="display serif" delay={80}>
            Every line is <em>intentional</em>
          </Reveal>
          <Reveal as="p" className="closer__intro" delay={160}>
            Photographs flatten paint. Move across <em>{subject.title}</em> to see the raised strands of sea-glass, teal and cobalt the way
            you would standing in front of it.
          </Reveal>
        </div>

        <div className="closer__grid">
          <Reveal className="closer__lens-wrap">
            <div
              ref={box}
              className={`closer__lens-box ${lens.on ? "is-on" : ""}`}
              style={{ aspectRatio: `${subject.w} / ${subject.h}` }}
              onPointerMove={(e) => move(e.clientX, e.clientY)}
              onPointerDown={(e) => move(e.clientX, e.clientY)}
              onPointerLeave={() => setLens((l) => ({ ...l, on: false }))}
            >
              <Image src={subject.image} alt={`${subject.title} by ${site.name}`} fill sizes="(max-width: 860px) 92vw, 44vw" />
              <span
                className="closer__lens"
                aria-hidden="true"
                style={{
                  left: `${lens.x}%`,
                  top: `${lens.y}%`,
                  backgroundImage: `url(${subject.image})`,
                  backgroundSize: `${ZOOM * 100}% auto`,
                  backgroundPosition: `${lens.x}% ${lens.y}%`,
                }}
              />
              <span className="room__badge mono">Move across the painting</span>
            </div>
          </Reveal>

          <ul className="closer__tiles">
            {details.map((d, i) => (
              <Reveal as="li" key={d.title} delay={i * 90}>
                <div className="closer__tile">
                  <Image src={d.image} alt="" fill sizes="(max-width: 860px) 45vw, 22vw" />
                </div>
                <h3 className="serif">{d.title}</h3>
                <p>{d.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
