import Image from "next/image";
import { steps, site } from "@/content/site";
import { Reveal } from "./Reveal";
import { InViewVideo } from "./InViewVideo";

export function Studio() {
  return (
    <section id="studio" className="studio" aria-labelledby="studio-title">
      <div className="wrap">
        <Reveal className="eyebrow mono">
          <em className="serif">03</em> In the studio
        </Reveal>
        <div className="studio__head">
          <Reveal as="h2" id="studio-title" className="display serif" delay={80}>
            From a dark ground <em>to a glowing figure</em>
          </Reveal>
          <Reveal as="p" className="studio__intro" delay={160}>
            Jars of colour, brushes in every cup, a palette table thick with old paint, and hours at the easel.
          </Reveal>
        </div>

        <div className="studio__grid">
          <Reveal className="studio__film">
            <div className="studio__arch">
              <InViewVideo src="/film/process.mp4" poster="/film/process-poster.jpg" label="Angela painting two figures, from the first brown ground to finished swirl lines" />
            </div>
            <p className="studio__cap mono">
              <span className="dot" /> Process film · two figures, start to finish
            </p>
          </Reveal>

          <ol className="studio__steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 80} className="step">
                <div className="step__img">
                  <Image src={s.image} alt={`${s.title}: ${s.text}`} fill sizes="(max-width: 860px) 40vw, 18vw" />
                </div>
                <div>
                  <span className="step__n serif">{s.n}</span>
                  <h3 className="serif">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="easel">
          <Reveal className="easel__photo">
            <Image src="/studio/at-work.jpg" alt={`${site.name} at her palette table in the studio`} fill sizes="(max-width: 860px) 92vw, 40vw" />
          </Reveal>
          <Reveal className="easel__text" delay={100}>
            <p className="eyebrow mono">On the easel</p>
            <h3 className="display-sm serif">
              Something new is <em>taking shape</em>
            </h3>
            <p>Lines going down one colour at a time. Follow the work as it comes together, and join the conversation in the comments.</p>
            <a className="btn btn--glow" href={site.instagram.href} target="_blank" rel="noreferrer">
              Follow @{site.instagram.handle} <i aria-hidden="true">↗</i>
            </a>
          </Reveal>
          <Reveal className="easel__film" delay={180}>
            <InViewVideo src="/film/at-the-easel.mp4" poster="/film/at-the-easel-poster.jpg" label="Angela painting at the easel" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
