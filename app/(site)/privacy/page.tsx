import Link from "next/link";
import { company } from "@/lib/site";

import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/privacy", "Privacy Notice | Fuselage Resources", "How Fuselage Resources uses the details you send through this website, who sees them, how long we keep them and your rights.");

const analyticsOn = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA4_ID || "");

// DRAFT for approval by Fuselage's privacy reviewer (see docs/LAUNCH.md). Retention period and processor list to confirm.
export default function Privacy() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Privacy notice</h1>
          <p className="lede">How {company.name} uses the details you send through this website.</p>
        </div>
      </header>
      <section className="section">
        <div className="wrap stack" style={{ maxWidth: "70ch" }}>
          <h2 style={{ fontSize: "1.4rem" }}>Who we are</h2>
          <p>{company.name}, {company.address} (&ldquo;we&rdquo;), decides how your details are used. Contact us about privacy at <a href={`mailto:${company.email}`}>{company.email}</a> or {company.phones[0]}.</p>

          <h2 style={{ fontSize: "1.4rem" }}>What we collect</h2>
          <p>When you send a request we receive your name, organisation, email address, phone or WhatsApp number, delivery location, the date you need goods by, and your message. We don&apos;t ask for ID numbers or payment details on this website.</p>

          <h2 style={{ fontSize: "1.4rem" }}>Why we use it</h2>
          <p>Only to answer your request: to send you a quotation, discuss a tender or partnership, set up a supply account, or follow up an order. We don&apos;t sell your details or use them for unrelated marketing.</p>

          <h2 style={{ fontSize: "1.4rem" }}>Who sees it</h2>
          <p>The member of our team who handles your type of request. Spiritus Agentic Solutions runs this website for us and can access requests only to keep the site working. Requests are delivered by email through our email provider and the site is hosted by our hosting provider; these services may store data outside Zimbabwe under their own security terms.</p>

          <h2 style={{ fontSize: "1.4rem" }}>How long we keep it</h2>
          <p>We keep requests for up to two years so we can follow up and keep records of quotations, unless you become a customer, in which case we keep the records our business and tax obligations require.</p>

          <h2 style={{ fontSize: "1.4rem" }}>Your rights</h2>
          <p>You can ask to see the details we hold about you, correct them, or ask us to delete them, by emailing <a href={`mailto:${company.email}`}>{company.email}</a>. If you&apos;re unhappy with how we handle your details you can complain to the Data Protection Authority (POTRAZ) under the Cyber and Data Protection Act [Chapter 12:07].</p>

          <h2 style={{ fontSize: "1.4rem" }}>Cookies</h2>
          {analyticsOn ? (
            <p>We use Google Analytics to count visits and see which pages and buttons are used (for example quote requests, WhatsApp, phone and email links). It sets cookies and receives your approximate location and device type, but not the details you type into the request form. We don&apos;t use advertising cookies. Our staff portal also uses a sign-in cookie, which isn&apos;t set when you browse the public pages.</p>
          ) : (
            <p>This website doesn&apos;t use advertising or analytics cookies. The only cookie is a sign-in cookie for our staff portal, which is needed for it to work and isn&apos;t set when you browse the public pages.</p>
          )}

          <p className="small muted">Last updated December 2026.</p>
          <p><Link href="/contact" className="btn btn-primary">Send a request</Link></p>
        </div>
      </section>
    </>
  );
}
