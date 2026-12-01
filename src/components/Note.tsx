import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Note() {
  return (
    <section className="note wrap" aria-label="A note from the studio">
      <Reveal as="blockquote" className="note__quote serif">
        <p>
          Sometimes, silence speaks <em>louder</em> than words.
        </p>
      </Reveal>
      <Reveal className="note__by mono" delay={120}>
        A note from the studio · @{site.instagram.handle}
      </Reveal>
      <Reveal className="note__body" delay={200}>
        <p>
          “I explore stillness through the movement of lines, colour and gesture. I’d love to hear your interpretation: what do you see beyond
          the figure? Let’s have a conversation through art.”
        </p>
      </Reveal>
    </section>
  );
}
