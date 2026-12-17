import Link from "next/link";

export const metadata = { title: "Page not found | Fuselage Resources", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="wrap" style={{ maxWidth: 720 }}>
        <p className="small"><Link href="/">Fuselage Resources</Link></p>
        <h1 style={{ marginTop: ".6rem" }}>We couldn&apos;t find that page</h1>
        <p className="lede" style={{ marginTop: "1rem" }}>The link may be old or mistyped. These are the most useful places to go next:</p>
        <ul className="chips" style={{ marginTop: "1.5rem" }}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/#services">What we supply</Link></li>
          <li><Link href="/procurement">Tenders and procurement</Link></li>
          <li><Link href="/contact">Request a quotation</Link></li>
        </ul>
        <p className="small muted" style={{ marginTop: "2rem" }}>Or call +263 773 239 084.</p>
      </div>
    </main>
  );
}
