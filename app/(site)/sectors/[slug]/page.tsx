import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { sectors, supplyPages, whatsappHref } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  return s ? pageMeta(`/sectors/${s.slug}`, s.title, s.description) : {};
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = sectors.filter((x) => x.slug !== s.slug);

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="crumb"><Link href="/#sectors">Who we supply</Link></p>
          <h1>{s.h1}</h1>
          <p className="lede">{s.lede}</p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <h2>What we supply to {s.name.toLowerCase()}</h2>
          <table className="clients" style={{ marginTop: "1.5rem" }}>
            <tbody>
              {s.needs.map((n) => {
                const page = supplyPages.find((p) => p.key === n.page)!;
                return (
                  <tr key={n.page}>
                    <th scope="row"><Link href={page.path}>{page.nav}</Link></th>
                    <td>{n.text}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {s.note && <p style={{ marginTop: "1.5rem" }}>{s.note} <Link href="/procurement">How we work with procurement teams</Link>.</p>}
        </div>
      </section>

      <section className="section bg-navy">
        <div className="wrap">
          <h2>One order, one contact</h2>
          <p className="lede" style={{ color: "#c3d2e4", marginTop: "1rem" }}>
            Send your list, bill of quantities or tender schedule. We confirm specifications, quote, agree lead times and payment terms, and deliver to your site, in phases if you need them.
          </p>
          <p className="btn-row" style={{ marginTop: "1.5rem" }}>
            <Link href="/contact?type=quote#enquiry" className="btn btn-primary">Request a quote</Link>
            <a href={whatsappHref()} className="btn btn-ghost btn-on-dark">WhatsApp us</a>
          </p>
        </div>
      </section>

      <section className="section-tight bg-chalk">
        <div className="wrap">
          <h2 style={{ fontSize: "1.3rem" }}>Other sectors we supply</h2>
          <ul className="chips" style={{ marginTop: "1rem" }}>
            {others.map((o) => <li key={o.slug}><Link href={`/sectors/${o.slug}`}>{o.name}</Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
