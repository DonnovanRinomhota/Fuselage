import type { Faq } from "@/lib/site";
import JsonLd from "./JsonLd";
import { faqLd } from "@/lib/seo";

/** Visible questions plus matching FAQPage data, from one array so they never drift apart. */
export default function Faqs({ faqs, title = "Questions" }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="section" id="faq">
      <JsonLd data={faqLd(faqs)} />
      <div className="wrap" style={{ maxWidth: 860 }}>
        <h2>{title}</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
