import Link from "next/link";
import { company, divisions, serviceHref, team } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About Fuselage Resources | Procurement & Supply, Norton",
  "Fuselage Resources is a procurement and supply company in Norton, Zimbabwe, serving government, institutions, contractors and farms. Request a quote.",
);

export default function About() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>About Fuselage Resources</h1>
          <p className="lede">{company.summary}</p>
        </div>
      </header>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>What we do</h2>
            <p style={{ marginTop: ".8rem" }}>
              One procurement partner instead of five suppliers. We handle quotations, specifications, order coordination and
              delivery, and we work alongside procurement teams on tender requirements.
            </p>
            <ul className="tick-list" style={{ columns: 1 }}>
              {divisions.map((d) => <li key={d.slug}><Link href={serviceHref(d.slug)}>{d.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 style={{ fontSize: "1.6rem" }}>Who to contact</h2>
            <table className="clients" style={{ marginTop: ".4rem" }}>
              <tbody>
                {Object.values(team).map((t) => (
                  <tr key={t.role}>
                    <th scope="row">{t.role}<div className="small muted" style={{ fontWeight: 400 }}>{t.handles}</div></th>
                    <td><a href={`mailto:${t.email}`}>{t.email}</a><br /><a href={`tel:${t.phone.replace(/\s/g, "")}`}>{t.phone}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-tight bg-chalk">
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Looking for a supplier you can rely on?</p>
          <Link href="/contact" className="btn btn-primary">Request a quotation</Link>
        </div>
      </section>
    </>
  );
}
