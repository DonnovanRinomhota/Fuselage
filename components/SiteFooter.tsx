import Link from "next/link";
import { company, mapsHref, sectors, supplyPages, whatsappHref } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <img src="/img/logo-white.png" alt={company.name} width={155} height={36} className="footer-logo" />
            <p>{company.positioning} for government entities, institutions, contractors and farms in Zimbabwe.</p>
          </div>
          <div>
            <h4>What we supply</h4>
            <ul>
              {supplyPages.map((p) => <li key={p.path}><Link href={p.path}>{p.nav}</Link></li>)}
              <li><Link href="/procurement">Tender & bulk procurement</Link></li>
            </ul>
          </div>
          <div>
            <h4>Who we supply</h4>
            <ul>
              {sectors.map((s) => <li key={s.slug}><Link href={`/sectors/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              {company.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>)}
              <li><a href={whatsappHref()}>WhatsApp</a></li>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li>{mapsHref() ? <a href={mapsHref()} target="_blank" rel="noopener">{company.address}</a> : company.address}</li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {company.name}. {company.positioning}. <Link href="/about">About</Link> · <Link href="/privacy">Privacy notice</Link></span>
          <span>Powered by <a href="mailto:admin@spiritustec.com">Spiritus Agentic Solutions</a></span>
        </div>
      </div>
    </footer>
  );
}
