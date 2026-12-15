import Link from "next/link";
import { company, divisions, supplyPages, whatsappHref, type SupplyPage } from "@/lib/site";
import { serviceLd, sharedFaqs } from "@/lib/seo";
import JsonLd from "./JsonLd";
import Faqs from "./Faqs";

export default function SupplyPageView({ page }: { page: SupplyPage }) {
  const services = page.services.map((s) => divisions.find((d) => d.slug === s)!).filter(Boolean);
  const others = supplyPages.filter((p) => p.path !== page.path);
  const multi = services.length > 1;

  return (
    <>
      <JsonLd data={serviceLd(page)} />
      <header className="page-head">
        <div className="wrap">
          <p className="crumb"><Link href="/#services">What we supply</Link></p>
          <h1>{page.h1}</h1>
          <p className="lede">{page.lede}</p>
          {multi && (
            <ul className="chips" style={{ marginTop: "1.5rem" }}>
              {services.map((d) => <li key={d.slug}><a href={`#${d.slug}`}>{d.short}</a></li>)}
            </ul>
          )}
        </div>
      </header>

      {services.map((d, i) => (
        <section key={d.slug} id={d.slug} className={`section${multi && i % 2 === 1 ? " bg-chalk" : ""}`}>
          <div className="wrap split">
            <div className="stack">
              {multi && <h2>{d.name}</h2>}
              <p className="strap">{d.strap}</p>
              <p style={{ fontSize: "1.1rem" }}>{d.intro}</p>
              <h3 style={{ marginTop: "1.5rem" }}>{d.listTitle}</h3>
              <ul className="tick-list">{d.items.map((x) => <li key={x}>{x}</li>)}</ul>
              {d.extraTitle && (
                <>
                  <h3 style={{ marginTop: "1.5rem" }}>{d.extraTitle}</h3>
                  <p>{typeof d.extra === "string" ? d.extra : d.extra?.join(", ")}</p>
                </>
              )}
            </div>
            <div className="stack">
              <h3>Who we supply</h3>
              <ul className="chips">{d.idealFor.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="callout" style={{ marginTop: "1.5rem" }}>
                <h3>{d.askTitle}</h3>
                <p>{d.ask}</p>
                <p className="btn-row" style={{ marginTop: "1rem" }}>
                  <Link href={`/contact?type=quote&service=${d.slug}#enquiry`} className="btn btn-primary">Request a quote</Link>
                  <a href={whatsappHref(d.short.toLowerCase())} className="btn btn-ghost" data-division={page.key}>WhatsApp us</a>
                </p>
                <p className="small muted" style={{ marginTop: ".8rem" }}>
                  Or call {company.phones.map((p, j) => <span key={p}>{j > 0 && " / "}<a href={`tel:${p.replace(/\s/g, "")}`} data-division={page.key}>{p}</a></span>)}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section-tight bg-chalk">
        <div className="wrap">
          <h2 style={{ fontSize: "1.3rem" }}>Also from Fuselage</h2>
          <ul className="chips" style={{ marginTop: "1rem" }}>
            {others.map((o) => <li key={o.path}><Link href={o.path}>{o.nav}</Link></li>)}
            <li><Link href="/procurement">Tender and bulk procurement</Link></li>
          </ul>
        </div>
      </section>

      <Faqs faqs={[...page.faqs, ...(page.key === "construction" ? [sharedFaqs.quote] : [])]} />
    </>
  );
}
