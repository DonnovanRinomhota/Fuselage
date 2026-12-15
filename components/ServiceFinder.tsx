"use client";
import Link from "next/link";
import { useState } from "react";
import { divisions, enquiryTypes, team, type EnquiryType } from "@/lib/site";
import { serviceHref } from "@/lib/site";

/**
 * "What are you looking for?" dropdown (team decision, 13 Dec 2026): visitors only see the service they choose.
 * The hero card and the services section share one selection, kept in ?service= so it can be shared.
 */
export default function ServiceFinder({ initial, intro }: { initial: string; intro: React.ReactNode }) {
  const [sel, setSel] = useState(divisions.some((d) => d.slug === initial) ? initial : "");
  const [type, setType] = useState<EnquiryType>("quote");
  const d = divisions.find((x) => x.slug === sel);
  const owner = team[enquiryTypes.find((t) => t.value === type)!.owner];

  function choose(slug: string) {
    setSel(slug);
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("service", slug);
    else url.searchParams.delete("service");
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  }

  const serviceSelect = (id: string) => (
    <select id={id} value={sel} onChange={(e) => choose(e.target.value)}>
      <option value="">Choose a service</option>
      {divisions.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
    </select>
  );

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>{intro}</div>
          <form
            className="ticket"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `/contact?type=${type}${sel ? `&service=${sel}` : ""}#enquiry`;
            }}
          >
            <div className="ticket-head">
              <h2>Start a request</h2>
              <p>Tell us what you need and it goes straight to the right person.</p>
            </div>
            <div className="ticket-body form">
              <div className="field">
                <label htmlFor="find-service">What are you looking for?</label>
                {serviceSelect("find-service")}
              </div>
              <div className="field">
                <label htmlFor="find-type">It&apos;s about</label>
                <select id="find-type" value={type} onChange={(e) => setType(e.target.value as EnquiryType)}>
                  {enquiryTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <p className="route" aria-live="polite">Goes to {owner.who} ({owner.handles.toLowerCase()}).</p>
              <button className="btn btn-primary" type="submit">Continue to your request</button>
              {d && <a className="small" href="#services">See how we supply {d.short.toLowerCase()}</a>}
            </div>
          </form>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="finder-head">
            <h2>{d ? d.name : "What are you looking for?"}</h2>
            <div className="field finder-select">
              <label htmlFor="find-service-2" className={d ? "sr-only" : undefined}>Choose a service</label>
              {serviceSelect("find-service-2")}
            </div>
          </div>
          <div aria-live="polite">
            {!d ? (
              <p className="lede" style={{ marginTop: "1rem" }}>
                Choose a service to see what we supply, who we supply and what to send us for a fast quotation.
              </p>
            ) : (
              <div className="service-panel">
                <div>
                  <p className="strap">{d.strap}</p>
                  <p>{d.intro}</p>
                  <h3 style={{ marginTop: "1.6rem" }}>{d.listTitle}</h3>
                  <ul className="tick-list">{d.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
                <div>
                  <h3>Who we supply</h3>
                  <ul className="chips">{d.idealFor.map((i) => <li key={i}>{i}</li>)}</ul>
                  <div className="callout" style={{ marginTop: "1.4rem" }}>
                    <h3>{d.askTitle}</h3>
                    <p>{d.ask}</p>
                  </div>
                  <p style={{ marginTop: "1.2rem", display: "flex", gap: ".7rem", flexWrap: "wrap" }}>
                    <Link href={`/contact?type=quote&service=${d.slug}#enquiry`} className="btn btn-primary">Request a quotation</Link>
                    <Link href={serviceHref(d.slug)} className="btn btn-ghost">Full service page</Link>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
