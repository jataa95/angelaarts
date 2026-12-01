import Image from "next/image";
import { features, site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Artist() {
  return (
    <section id="artist" className="artist" aria-labelledby="artist-title">
      <div className="wrap artist__grid">
        <Reveal className="artist__portrait">
          <div className="artist__photo">
            <Image src="/artist/angela.jpg" alt={`Portrait of ${site.fullName}`} fill sizes="(max-width: 860px) 80vw, 34vw" />
          </div>
          <p className="artist__sign serif">{site.fullName}</p>
        </Reveal>

        <div className="artist__text">
          <Reveal className="eyebrow mono">
            <em className="serif">04</em> The artist
          </Reveal>
          <Reveal as="h2" id="artist-title" className="display serif" delay={80}>
            Turning lived experience into <em>acts that heal</em>
          </Reveal>
          <Reveal className="artist__bio" delay={140}>
            <p>
              <strong>{site.fullName}</strong> is a figurative impressionist painter, visual storyteller and creative visionary. Her work draws
              from African heritage to explore identity, vulnerability and human connection, turning lived experience into creative acts that
              heal and spark reflection.
            </p>
            <p>
              She paints the body not as skin and shadow but as a web of moving lines: cobalt faces, ember chests, limbs of lilac and gold.
              Figures rest, crouch, turn away or look straight back at you, and in their stillness the lines keep moving. The paintings ask
              what quiet strength looks like, and what we carry beneath the surface.
            </p>
          </Reveal>

          <Reveal as="dl" className="facts" delay={200}>
            <div>
              <dt className="mono">Practice</dt>
              <dd>Figurative impressionism</dd>
            </div>
            <div>
              <dt className="mono">Medium</dt>
              <dd>Acrylic on canvas</dd>
            </div>
            <div>
              <dt className="mono">Signature</dt>
              <dd>Swirl lines</dd>
            </div>
            <div>
              <dt className="mono">Studio</dt>
              <dd>{site.place}</dd>
            </div>
          </Reveal>

          <Reveal className="features" delay={240}>
            <p className="eyebrow mono">Exhibitions &amp; features</p>
            <ul>
              {features.map((f) => (
                <li key={f.title}>
                  <span className="features__year serif">{f.year}</span>
                  <span>
                    <strong className="serif">{f.title}</strong>
                    <small>{f.note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
