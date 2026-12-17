import EnquiryForm from "@/components/EnquiryForm";
import { company, divisions, enquiryTypes, mapsHref, team, type EnquiryType } from "@/lib/site";

import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Request a Quotation | Fuselage Resources, Norton Zimbabwe",
  "Send your requirements, bill of quantities or tender schedule to Fuselage Resources and get a reference number straight away. Request a quote.",
);

const formErrors: Record<string, string> = {
  invalid: "Your request wasn't sent. Fill in your name, email, phone number and at least a few words about what you need, then send it again.",
  busy: "Too many requests from this connection. Wait ten minutes, or call us.",
  delivery: "Your request couldn't be delivered to our team. Call +263 773 239 084 or email enquiries@fuselageresources.com.",
  empty: "The request was empty. Fill in the form and send it again.",
};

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
          {sp.sent && /^FR-\d{6}-[A-Z0-9]{4}$/.test(sp.sent) ? (
            <div className="notice notice-ok" role="status">
              <h3 style={{ color: "inherit" }}>Request sent</h3>
              <p>Your reference is <strong>{sp.sent}</strong>. We&apos;ve emailed you a copy, and the right person will reply.</p>
            </div>
          ) : (
            <div>
              {sp.error && (
                <p className="notice notice-err" role="alert" style={{ marginBottom: "1rem" }}>
                  {formErrors[sp.error] ?? formErrors.invalid}
                </p>
              )}
              <EnquiryForm defaultType={type} defaultService={service} />
            </div>
          )}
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
