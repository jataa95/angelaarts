"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site, works } from "@/content/site";
import { ENQUIRE_EVENT } from "./Works";
import { Reveal } from "./Reveal";

const kinds = ["A commissioned painting", "Buying an existing work", "A portrait of someone I love", "Exhibition or press", "Something else"];
const sizes = ["Not sure yet", "Small · up to 24 in", "Medium · 24–36 in", "Large · 36–48 in", "Statement · 48 in +"];

export function Commission() {
  const [kind, setKind] = useState(kinds[0]);
  const [work, setWork] = useState("");
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    const on = (e: Event) => {
      setKind(kinds[1]);
      setWork((e as CustomEvent<string>).detail);
    };
    window.addEventListener(ENQUIRE_EVENT, on);
    return () => window.removeEventListener(ENQUIRE_EVENT, on);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hello Angela,`,
      ``,
      `Enquiry: ${kind}${work ? ` — ${work}` : ""}`,
      `Size: ${f.get("size")}`,
      f.get("place") ? `Shipping to: ${f.get("place")}` : "",
      ``,
      String(f.get("story") || ""),
      ``,
      `— ${f.get("name") || ""}`,
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "");
    const text = lines.join("\n");

    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setNote("Opening WhatsApp with your message filled in.");
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${kind}`)}&body=${encodeURIComponent(text)}`;
      setNote("Opening your email app with everything filled in.");
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setNote("Your message is copied. Paste it into the Instagram chat that just opened.");
      } catch {
        setNote("Instagram is opening. Send Angela your message there.");
      }
      window.open(site.instagram.dm, "_blank", "noopener");
    }
  }

  const channel = site.whatsapp ? "WhatsApp" : site.email ? "email" : "Instagram";

  return (
    <section id="commission" className="commission" aria-labelledby="commission-title">
      <div className="wrap commission__grid">
        <div className="commission__intro">
          <Reveal className="eyebrow mono">
            <em className="serif">06</em> Commission
          </Reveal>
          <Reveal as="h2" id="commission-title" className="display serif" delay={80}>
            Let’s have a conversation <em>through art</em>
          </Reveal>
          <Reveal as="p" delay={140}>
            Tell Angela who or what the painting is for, the feeling it should hold and where it will live. Or ask about a work you saw above.
            You’ll hear back with ideas, sizes and a quote.
          </Reveal>
          <Reveal as="dl" className="commission__links" delay={200}>
            <div>
              <dt className="mono">Instagram</dt>
              <dd>
                <a href={site.instagram.href} target="_blank" rel="noreferrer">
                  @{site.instagram.handle}
                </a>
              </dd>
            </div>
            {site.email && (
              <div>
                <dt className="mono">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
            )}
            {site.whatsapp && (
              <div>
                <dt className="mono">WhatsApp</dt>
                <dd>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                    +{site.whatsapp}
                  </a>
                </dd>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal as="form" className="form" onSubmit={submit} delay={120}>
          <label className="field">
            <span className="mono">Your name</span>
            <input name="name" autoComplete="name" required placeholder="First and last name" />
          </label>
          <label className="field">
            <span className="mono">I’m interested in</span>
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              {kinds.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          {kind === kinds[1] && (
            <label className="field">
              <span className="mono">Which work?</span>
              <select value={work} onChange={(e) => setWork(e.target.value)}>
                <option value="">Choose a painting</option>
                {works.map((w) => (
                  <option key={w.slug}>{w.title}</option>
                ))}
              </select>
            </label>
          )}
          <div className="form__row">
            <label className="field">
              <span className="mono">Size</span>
              <select name="size" defaultValue={sizes[0]}>
                {sizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span className="mono">Shipping to</span>
              <input name="place" autoComplete="address-level2" placeholder="City, country" />
            </label>
          </div>
          <label className="field">
            <span className="mono">Tell the story</span>
            <textarea name="story" rows={4} placeholder="Who is it for? What mood or colours do you imagine? Any photos you’d like to share?" />
          </label>
          <button className="btn btn--glow" type="submit">
            Send via {channel} <i aria-hidden="true">↗</i>
          </button>
          <p className="form__note" role="status">
            {note ?? `This opens ${channel} with your message ready to send.`}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
