import Link from "next/link";
import type { Metadata } from "next";
import PortalNav from "@/components/portal/PortalNav";
import { requireSession } from "@/lib/portal-session";
import { inboxFor } from "@/lib/sofala-sample";
import { loadTenders } from "@/lib/tenders";
import { certs, daysLeft } from "@/lib/compliance";

export const metadata: Metadata = { title: { default: "Sofala", template: "%s | Sofala" }, robots: { index: false } };

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const s = await requireSession();
  const { tenders } = await loadTenders();
  const unread = inboxFor(tenders, Math.min(...certs.map((c) => daysLeft(c.expires)))).filter((m) => m.unread).length;
  return (
    <div className="portal">
      <header className="portal-top">
        <Link href="/portal" className="portal-mark"><b>SOFALA</b><span>{s.company}</span></Link>
        <div className="who">
          <span>{s.name}</span>
          <form method="post" action="/api/portal/logout"><button type="submit">Sign out</button></form>
        </div>
      </header>
      <p className="sample-bar" role="note">
        Tenders are real (team screenings and the 13 Nov 2026 Government Gazette); bid progress and tasks are examples.
        Until an authorised PRAZ feed is in place, new tenders are added manually by the Spiritus team.
      </p>
      <PortalNav unread={unread} />
      <main className="portal-main" id="main">{children}</main>
    </div>
  );
}
