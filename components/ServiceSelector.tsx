"use client";
import Link from "next/link";
import { useState } from "react";
import { divisions } from "@/lib/site";

/** Pick one of the five services and see only what's relevant to it. The choice is kept in ?service= so it can be shared. */
export default function ServiceSelector({ initial }: { initial: string }) {
  const [sel, setSel] = useState(divisions.some((d) => d.slug === initial) ? initial : "all");

  function choose(slug: string) {
    setSel(slug);
    const url = new URL(window.location.href);
    if (slug === "all") url.searchParams.delete("service");
    else url.searchParams.set("service", slug);
    window.history.replaceState(null, "", `${url.pathname}${url.search}#services`);
  }

  const shown = sel === "all" ? divisions : divisions.filter((d) => d.slug === sel);
  const one = sel !== "all";

  return (
    <>
      <div className="selector" role="group" aria-label="Choose a service">
        <button type="button" aria-pressed={sel === "all"} onClick={() => choose("all")}>All five</button>
        {divisions.map((d) => (
          <button key={d.slug} type="button" aria-pressed={sel === d.slug} onClick={() => choose(d.slug)}>{d.short}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{one ? `Showing ${shown[0].name}` : "Showing all five services"}</p>

      <div className="divisions">
        {shown.map((d) => (
          <article className="division" key={d.slug}>
            <div className="division-photo">
              <img src={d.photo} alt="" loading="lazy" width={800} height={600} />
            </div>
            <div>
              <h3>{d.name}</h3>
              <p className="strap">{d.strap}</p>
              <p>{d.intro}</p>
              <ul className="tick-list">{(one ? d.items : d.items.slice(0, 6)).map((i) => <li key={i}>{i}</li>)}</ul>
              {one && (
                <>
                  <h4 style={{ marginTop: "1.2rem" }}>Who we supply</h4>
                  <ul className="chips">{d.idealFor.map((i) => <li key={i}>{i}</li>)}</ul>
                  <div className="callout" style={{ marginTop: "1.4rem" }}>
                    <h3>{d.askTitle}</h3>
                    <p>{d.ask}</p>
                  </div>
                </>
              )}
              <p style={{ marginTop: "1.2rem", display: "flex", gap: ".7rem", flexWrap: "wrap" }}>
                <Link href={`/contact?type=quote&service=${d.slug}#enquiry`} className="btn btn-primary">Request a quote</Link>
                <Link href={`/services/${d.slug}`} className="btn btn-ghost">{one ? "Full service page" : `More on ${d.short.toLowerCase()}`}</Link>
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
