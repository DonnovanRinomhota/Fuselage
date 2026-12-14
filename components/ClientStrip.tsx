import { pastClients } from "@/lib/site";

/** Past clients scrolling right to left (Ernest, 13 Dec 2026). Hidden until the list is filled in. */
export default function ClientStrip() {
  if (!pastClients.length) return null;
  const row = [...pastClients, ...pastClients];
  return (
    <section className="section-tight clients-strip" aria-labelledby="clients-h">
      <div className="wrap"><h2 id="clients-h" style={{ fontSize: "1.3rem" }}>Organisations we have supplied</h2></div>
      <div className="marquee" aria-hidden="true">
        <ul>{row.map((c, i) => <li key={i}>{c}</li>)}</ul>
      </div>
      <ul className="sr-only">{pastClients.map((c) => <li key={c}>{c}</li>)}</ul>
    </section>
  );
}
