import Link from "next/link";
import RequestTicket from "@/components/RequestTicket";
import ServiceSelector from "@/components/ServiceSelector";
import { clientGroups, company, divisions, process } from "@/lib/site";

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const service = (await searchParams).service || "all";
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Water, building materials and food supply from one Norton team</h1>
            <p className="lede">
              Fuselage Resources drills boreholes, supplies construction materials and delivers meat, fresh produce and
              groceries to government entities, institutions, contractors, farmers and households.
            </p>
            <ul className="hero-divisions" aria-label="What we supply">
              {divisions.map((d) => <li key={d.slug}>{d.short}</li>)}
            </ul>
            <div className="hero-contact">
              {company.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </div>
          </div>
          <RequestTicket />
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <h2>What do you need?</h2>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Choose a service to see what we supply, who we supply and what to send us for a fast quote.
          </p>
          <ServiceSelector initial={service} />
        </div>
      </section>

      <section className="section bg-navy">
        <div className="wrap">
          <h2>How an order moves</h2>
          <p className="lede" style={{ color: "#c3d2e4", marginTop: "1rem" }}>
            Simple and transparent. We work alongside procurement teams on tender requirements, including phased deliveries.
          </p>
          <ol className="process">
            {process.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>
            ))}
          </ol>
          <p style={{ marginTop: "2.5rem" }}>
            <Link href="/how-we-work" className="btn btn-ghost">See how we work with procurement teams</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Who we supply</h2>
            <p className="lede" style={{ marginTop: "1rem" }}>
              From government to individuals. Every supply plan is tailored to the scope, quantities, location,
              specifications and timeline of the requirement.
            </p>
          </div>
          <table className="clients">
            <tbody>
              {clientGroups.map((c) => (
                <tr key={c.name}><th scope="row">{c.name}</th><td>{c.who}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </>
  );
}
