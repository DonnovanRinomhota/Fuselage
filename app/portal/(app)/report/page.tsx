import Link from "next/link";
import PrintButton from "@/components/portal/PrintButton";
import { loadTenders, READ_ERROR_NOTICE } from "@/lib/tenders";
import { recLabel } from "@/lib/sofala-sample";
import { RecBadge, StateBadge } from "@/components/portal/TenderBits";

export const metadata = { title: "Monthly report" };

// Services agreement signed 8 Dec (SAS) / 11 Dec 2026 (Fuselage), clauses 3.2–3.6 and 4.1. No per-tender fee (3.4).
// Subscription invoiced after month end, due on the 15th of the next month (8.2); success fee due within 90 days of award (4.4).
const SUBSCRIPTION = 30; // USD per month, flat
const MONTHLY_CAP = 50; // opportunities identified, screened, uploaded and shared per calendar month
const SUCCESS_FEE = 0.0175; // 1.75% of contract value on contracts awarded from SAS opportunities

const monthName = (ym: string) => new Date(`${ym}-01T12:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const usd = (n: number) => `USD ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default async function Report({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { tenders, readError } = await loadTenders();
  const months = [...new Set(tenders.map((t) => t.screenedOn?.slice(0, 7)).filter(Boolean) as string[])].sort().reverse();
  const month = sp.month && /^\d{4}-\d{2}$/.test(sp.month) ? sp.month : months[0] ?? new Date().toISOString().slice(0, 7);

  const screened = tenders.filter((t) => t.screenedOn?.startsWith(month)).sort((a, b) => (a.screenedOn! < b.screenedOn! ? -1 : 1));
  const pursued = screened.filter((t) => ["shortlisted", "input_needed", "ready_for_review", "approved"].includes(t.state));
  const byDecision = (d: string) => screened.filter((t) => t.recommendation?.decision === d).length;
  const submitted = 0; // recorded in the next phase (bid submission tracking)
  const wonValue = 0; // recorded in the next phase (contract award tracking)
  const used = Math.min(screened.length, MONTHLY_CAP);

  return (
    <>
      <div className="page-actions no-print">
        <p className="small" style={{ margin: 0 }}>
          Month:{" "}
          {months.map((m, i) => (
            <span key={m}>{i > 0 && " · "}{m === month ? <b>{monthName(m)}</b> : <Link href={`/portal/report?month=${m}`}>{monthName(m)}</Link>}</span>
          ))}
        </p>
        <PrintButton />
      </div>

      <h1 style={{ marginTop: "1rem" }}>Monthly report: {monthName(month)}</h1>
      {readError && <p className="notice notice-err" role="alert" style={{ margin: "1rem 0" }}>{READ_ERROR_NOTICE} Counts below may be too low: don't invoice from this report until it loads fully.</p>}
      <p className="muted" style={{ marginTop: ".4rem" }}>Spiritus Agentic Solutions for Fuselage Resources</p>

      <div className="today">
        <div className="panel"><span className="n">{used}<span className="small muted" style={{ fontSize: "1rem" }}> / {MONTHLY_CAP}</span></span>Opportunities shared this month</div>
        <div className="panel"><span className="n">{pursued.length}</span>Opportunities pursued</div>
        <div className="panel"><span className="n">{submitted}</span>Bids submitted</div>
        <div className="panel"><span className="n">0</span>Contracts won</div>
      </div>

      <div className="grid-2">
        <section className="panel">
          <h2>Tenders screened</h2>
          <p className="small muted" style={{ margin: ".3rem 0 .8rem" }}>Recommendations: {byDecision("bid")} {recLabel.bid.toLowerCase()}, {byDecision("review")} to decide, {byDecision("no-bid")} {recLabel["no-bid"].toLowerCase()}.</p>
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Screened</th><th>Tender</th><th>Advice</th><th>Status</th></tr></thead>
              <tbody>
                {screened.map((t) => (
                  <tr key={t.id}>
                    <td>{new Date(t.screenedOn!).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</td>
                    <td><Link href={`/portal/tenders/${t.id}`}>{t.title}</Link><div className="small muted">{t.entity} · {t.reference}</div></td>
                    <td><RecBadge rec={t.recommendation} /></td>
                    <td><StateBadge state={t.state} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: ".8rem" }}>Counts tenders Spiritus identified and shared. Tenders Fuselage uploads itself aren&apos;t counted.</p>
        </section>

        <section className="panel">
          <h2>Fees this month</h2>
          <table className="screen-table">
            <tbody>
              <tr><td>Monthly subscription</td><td>{used} of {MONTHLY_CAP} opportunities</td><td style={{ textAlign: "right" }}><b>{usd(SUBSCRIPTION)}</b></td></tr>
              <tr><td>Success fee (1.75%)</td><td>{usd(wonValue)} awarded</td><td style={{ textAlign: "right" }}><b>{usd(wonValue * SUCCESS_FEE)}</b></td></tr>
              <tr><td colSpan={2}><b>Total (excl. VAT)</b></td><td style={{ textAlign: "right" }}><b>{usd(SUBSCRIPTION + wonValue * SUCCESS_FEE)}</b></td></tr>
            </tbody>
          </table>
          <p className="small muted" style={{ marginTop: ".8rem" }}>
            Terms from the signed services agreement (signed 8 and 11 Dec 2026). The subscription is the same whether fewer than 50
            or the full 50 opportunities are shared, and an opportunity is counted once even if it&apos;s updated.
            Subscription invoiced after month end, due on the 15th. Website and hosting are invoiced separately.
          </p>
        </section>
      </div>
    </>
  );
}
