import Link from "next/link";
import ServiceFinder from "@/components/ServiceFinder";
import ClientStrip from "@/components/ClientStrip";
import { clientGroups, company, divisions, process } from "@/lib/site";

const faqs = [
  {
    q: "What does Fuselage Resources do?",
    a: `${company.summary} We cover borehole drilling and water solutions, construction materials, meat products, fresh produce, and groceries and provisions.`,
  },
  {
    q: "Do you supply government and council tenders?",
    a: "Yes. We are registered with PRAZ and work alongside procurement teams on tender requirements, including phased deliveries for framework agreements.",
  },
  {
    q: "How do I get a quotation?",
    a: "Send your list, bill of quantities or tender schedule through the request form, by email or by phone. You get a reference number straight away and the right person replies.",
  },
  {
    q: "How does payment work?",
    a: "Payment terms are agreed when your order or purchase order is confirmed. Depending on the order, you pay upfront or after delivery.",
  },
  {
    q: "Where do you deliver?",
    a: "We are based in Norton and supply clients in Harare and other provinces. Tell us your delivery location when you ask for a quotation.",
  },
];

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const service = (await searchParams).service || "";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: company.name,
      description: company.summary,
      slogan: company.positioning,
      email: company.email,
      telephone: company.phones,
      address: { "@type": "PostalAddress", streetAddress: "5686 Knowe", addressLocality: "Norton", addressCountry: "ZW" },
      areaServed: { "@type": "Country", name: "Zimbabwe" },
      makesOffer: divisions.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d.name } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceFinder
        initial={service}
        intro={
          <>
            <h1>Unified procurement solutions</h1>
            <p className="lede">
              Tell us what you need. We source it, quote it and deliver it for government entities, institutions,
              contractors and businesses across Zimbabwe, from one point of contact.
            </p>
          </>
        }
      />

      <section className="section bg-navy">
        <div className="wrap">
          <h2>How an order moves</h2>
          <p className="lede" style={{ color: "#c3d2e4", marginTop: "1rem" }}>
            Simple and transparent. We work alongside procurement teams on tender requirements, including phased deliveries.
          </p>
          <ol className="process">
            {process.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Who we supply</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Every supply plan fits the scope, quantities, location, specifications and timeline of the requirement.
            </p>
          </div>
          <table className="clients">
            <tbody>{clientGroups.map((c) => <tr key={c.name}><th scope="row">{c.name}</th><td>{c.who}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <ClientStrip />

      <section className="section bg-chalk" id="partner">
        <div className="wrap">
          <h2>Partner with us</h2>
          <div className="paths">
            <div>
              <h3>Need supplies?</h3>
              <p>Send your list or bill of quantities and get a quotation.</p>
              <Link href="/contact?type=quote#enquiry" className="btn btn-primary">Request a quotation</Link>
            </div>
            <div>
              <h3>Running a tender?</h3>
              <p>Invite us to bid, or talk to us about a supply partnership.</p>
              <Link href="/contact?type=tender#enquiry" className="btn btn-ghost">Discuss a tender</Link>
            </div>
            <div>
              <h3>Buying regularly?</h3>
              <p>Open a supply account for repeat orders and scheduled deliveries.</p>
              <Link href="/contact?type=account#enquiry" className="btn btn-ghost">Open a supply account</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <h2>Questions</h2>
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
    </>
  );
}
