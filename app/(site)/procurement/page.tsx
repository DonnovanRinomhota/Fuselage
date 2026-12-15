import Link from "next/link";
import { praz, process, team, whatsappHref } from "@/lib/site";
import { pageMeta, sharedFaqs } from "@/lib/seo";
import Faqs from "@/components/Faqs";

export const metadata = pageMeta(
  "/procurement",
  "Tender & Bulk Procurement Partner in Zimbabwe | Fuselage",
  "PRAZ-registered in five categories. Send your bill of quantities or tender schedule for one quote, one contact and phased delivery. Request a quote.",
);

const validUntil = new Date(`${praz.validUntil}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Procurement() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>From bill of quantities to phased delivery</h1>
          <p className="lede">
            One quote, one contact and one delivery plan for tenders, framework agreements and bulk orders. We provide
            quotations, specifications, order coordination and delivery, and work alongside procurement teams on tender requirements.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <h2>From enquiry to delivery</h2>
          <ol className="process">
            {process.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section bg-chalk" id="praz">
        <div className="wrap split">
          <div>
            <h2>PRAZ registration</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              Registered with the Procurement Regulatory Authority of Zimbabwe, supplier number {praz.supplierNumber}.
            </p>
            <p className="small muted" style={{ marginTop: ".8rem" }}>Certificates valid until {validUntil}.</p>
          </div>
          <table className="clients">
            <tbody>
              {praz.categories.map((c) => <tr key={c.code}><th scope="row">{c.code}</th><td>{c.name}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Send us the right documents</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>A complete request gets a faster quote.</p>
          </div>
          <div className="stack">
            <div><h3>Tenders</h3><p className="muted">The tender schedule or bid document, closing date and any clarifications issued.</p></div>
            <div><h3>Construction materials</h3><p className="muted">Bill of quantities or material list with grades, preferred brands, delivery address and required date.</p></div>
            <div><h3>Food supply for institutions</h3><p className="muted">Product list, pack sizes, temperature requirements, delivery frequency and food-safety documentation needed.</p></div>
            <div><h3>Boreholes</h3><p className="muted">Site location, intended water use and storage needs.</p></div>
            <div><h3>Payment</h3><p className="muted">Terms are agreed when your order or purchase order is confirmed: upfront, or after delivery.</p></div>
          </div>
        </div>
      </section>

      <section className="section bg-chalk">
        <div className="wrap">
          <h2>Who to contact</h2>
          <table className="clients" style={{ marginTop: "1.5rem" }}>
            <tbody>
              {Object.values(team).map((p) => (
                <tr key={p.role}><th scope="row">{p.handles}</th><td>{p.role}: <a href={`mailto:${p.email}`}>{p.email}</a>, <a href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a></td></tr>
              ))}
            </tbody>
          </table>
          <p className="btn-row" style={{ marginTop: "2rem" }}>
            <Link href="/contact?type=tender#enquiry" className="btn btn-primary">Send your tender schedule</Link>
            <a href={whatsappHref("a tender")} className="btn btn-ghost">WhatsApp us</a>
          </p>
        </div>
      </section>

      <Faqs faqs={[sharedFaqs.quote, sharedFaqs.tender]} />
    </>
  );
}
