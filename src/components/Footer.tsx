import { nav, site, works } from "@/content/site";
import { Swirl } from "./Swirl";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__cols">
          <div>
            <p className="eyebrow mono">Explore</p>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mono">Works</p>
            <ul>
              {works.map((w) => (
                <li key={w.slug}>
                  <a href={`#${w.slug}`}>
                    {w.title}
                    {w.year !== "—" ? `, ${w.year}` : ""}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mono">Studio</p>
            <ul>
              <li>
                <a href={site.instagram.href} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              <li>
                <a href="#commission">Start a commission</a>
              </li>
              <li>
                <a href="#top">Back to top ↑</a>
              </li>
            </ul>
          </div>
        </div>

        <Swirl variant="rule" id="foot-swirl" className="footer__swirl" />

        <p className="footer__mark serif" aria-hidden="true">
          {site.first} <em>{site.last}</em>
        </p>

        <div className="footer__base mono">
          <span>© {site.fullName}. All artworks are the artist’s own.</span>
          <span>{site.motto}</span>
          <a href={site.credit.href} target="_blank" rel="noreferrer">
            Site by {site.credit.name}
          </a>
        </div>
      </div>
    </footer>
  );
}
