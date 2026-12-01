import { faqs } from "@/content/site";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div>
          <Reveal className="eyebrow mono">
            <em className="serif">05</em> Questions
          </Reveal>
          <Reveal as="h2" id="faq-title" className="display serif" delay={80}>
            Before you <em>ask</em>
          </Reveal>
        </div>
        <div className="faq__list">
          {faqs.map((f, i) => (
            <Reveal as="details" key={f.q} delay={i * 60}>
              <summary className="serif">
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
