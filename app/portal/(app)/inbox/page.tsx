import Link from "next/link";
import { inboxFor } from "@/lib/sofala-sample";
import { loadTenders, READ_ERROR_NOTICE } from "@/lib/tenders";
import { certs, daysLeft } from "@/lib/compliance";

export const metadata = { title: "Inbox" };

export default async function Inbox() {
  const { tenders, readError } = await loadTenders();
  const items = inboxFor(tenders, Math.min(...certs.map((c) => daysLeft(c.expires))));
  return (
    <>
      <h1>Inbox</h1>
      {readError && <p className="notice notice-err" role="alert" style={{ margin: "1rem 0" }}>{READ_ERROR_NOTICE}</p>}
      <p className="muted" style={{ marginTop: ".4rem" }}>Alerts for open tenders and certificates, worked out from today&apos;s date. Closed tenders don&apos;t raise alerts. Reading a message never approves a bid or closes a task.</p>
      <ul className="tlist panel inbox" style={{ marginTop: "1.2rem", padding: 0 }}>
        {items.length === 0 && <li className="muted" style={{ padding: "1rem" }}>No alerts right now.</li>}
        {items.map((m) => (
          <li key={m.id} data-unread={m.unread}>
            <Link href={m.href}>{m.title}</Link>
            {m.unread && <span className="badge badge-new" style={{ marginLeft: ".6rem" }}>New</span>}
            <div className="meta">{m.when}. {m.body}</div>
          </li>
        ))}
      </ul>
    </>
  );
}
