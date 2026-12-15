import EnquiryForm from "@/components/EnquiryForm";
import { company, divisions, enquiryTypes, mapsHref, team, type EnquiryType } from "@/lib/site";

import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Request a Quotation | Fuselage Resources, Norton Zimbabwe",
  "Send your requirements, bill of quantities or tender schedule to Fuselage Resources and get a reference number straight away. Request a quote.",
);

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const type = (enquiryTypes.some((t) => t.value === sp.type) ? sp.type : "quote") as EnquiryType;
  const service = divisions.some((d) => d.slug === sp.service) ? sp.service! : "";

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Request a quotation</h1>
          <p className="lede">Send your requirements and the right person replies. You get a reference number straight away.</p>
        </div>
      </header>
      <section className="section" id="enquiry">
        <div className="wrap split split-7-4">
          <EnquiryForm defaultType={type} defaultService={service} />
          <aside className="stack">
            <div className="panel">
              <h2 style={{ fontSize: "1.2rem" }}>What happens next</h2>
              <ol className="steps-small">
                <li>You get a reference number straight away, and a copy by email.</li>
                <li>The right person picks it up: {team.director.who} for tenders, {team.sales.who} for quotations and accounts, {team.operations.who} for orders.</li>
                <li>We reply with questions or a quotation.</li>
              </ol>
            </div>
            <p className="small muted">Prefer to call? {company.phones[0]}</p>
            {mapsHref() && <p className="small muted">Visit us: <a href={mapsHref()} target="_blank" rel="noopener">{company.address} (map)</a></p>}
          </aside>
        </div>
      </section>
    </>
  );
}
