import Link from "next/link";
import ServiceFinder from "@/components/ServiceFinder";
import ClientStrip from "@/components/ClientStrip";
import { clientGroups, process, type Faq } from "@/lib/site";
import { pageMeta, sharedFaqs } from "@/lib/seo";
import Faqs from "@/components/Faqs";

export const metadata = pageMeta(
  "/",
  "Fuselage Resources | Procurement & Supply, Norton Zimbabwe",
  "Fuselage Resources in Norton: one supplier of borehole drilling, construction materials and bulk food for institutions and farms. Request a quote.",
);

const faqs: Faq[] = [
  {
    q: "Who supplies boreholes, building materials and food to institutions in Zimbabwe?",
    a: "Fuselage Resources in Norton gives government, institutions, contractors and farms one point of contact for borehole drilling, construction materials and bulk food, from quotation to phased delivery.",
  },
  sharedFaqs.quote,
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


  return (
    <>
      <ServiceFinder
        initial={service}
        intro={
          <>
            <h1>One supplier for water, building and food supply in Zimbabwe</h1>
            <p className="lede">
              Unified procurement solutions: tell us what you need. We source it, quote it and deliver it for government
              entities, institutions, contractors and farms across Zimbabwe, from one point of contact.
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

      <section className="section" id="sectors">
        <div className="wrap split">
          <div>
            <h2>Who we supply</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Every supply plan fits the scope, quantities, location, specifications and timeline of the requirement.
            </p>
          </div>
          <table className="clients">
            <tbody>
              {clientGroups.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</th>
                  <td>{c.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>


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

      <Faqs faqs={faqs} />
      <ClientStrip />
    </>
  );
}
