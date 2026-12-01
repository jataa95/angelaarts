import Image from "next/image";
import { site, works } from "@/content/site";
import { Swirl } from "./Swirl";

export function Hero() {
  const lead = works[0];
  const blue = works.find((w) => w.slug === "blue-becoming")!;
  const silent = works.find((w) => w.slug === "silent-resonance")!;
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__meta wrap mono">
        <span>N° 01–{String(works.length).padStart(2, "0")}</span>
        <span>Selected paintings</span>
        <span className="hide-sm">Acrylic on canvas</span>
        <span className="hide-sm">Figurative painter · {site.place}</span>
      </div>

      <div className="hero__stage wrap">
        <Swirl className="hero__swirl" id="hero-swirl" />
        <h1 className="hero__name">
          <span className="hero__first">{site.first}</span>
          <span className="hero__last">{site.last}</span>
          <span className="sr-only">, Nigerian figurative painter</span>
        </h1>

        <figure className="hero__arch">
          <div className="hero__arch-frame">
            <Image src={lead.image} alt={`${lead.title}, ${lead.year}, by ${site.name}`} fill priority sizes="(max-width: 760px) 78vw, 34vw" />
          </div>
          <figcaption className="mono">
            <span>01 / {String(works.length).padStart(2, "0")}</span>
            <em className="serif">
              {lead.title}, {lead.year}
            </em>
          </figcaption>
        </figure>

        <figure className="hero__card hero__card--a">
          <Image src={blue.image} alt="" fill sizes="160px" />
        </figure>
        <figure className="hero__card hero__card--b">
          <Image src={silent.image} alt="" fill sizes="140px" />
        </figure>
      </div>

      <div className="hero__foot wrap">
        <p className="hero__motto serif">
          Stillness, drawn in <em>moving lines.</em>
        </p>
        <p className="hero__lede">
          Figures built from swirling lines of colour. Paintings that draw from African heritage to explore identity, vulnerability and the
          quiet strength of being human.
        </p>
        <div className="hero__ctas">
          <a href="#works" className="btn btn--glow">
            View the works <i aria-hidden="true">↓</i>
          </a>
          <a href="#commission" className="btn btn--ghost">
            Commission a piece <i aria-hidden="true">↗</i>
          </a>
        </div>
      </div>

      <div className="hero__ticker wrap">
        <span className="pill mono">Featured</span>
        <span className="serif">The Cultured App — Artist Spotlight</span>
        <span className="mono hide-sm">@{site.instagram.handle}</span>
      </div>
    </section>
  );
}
