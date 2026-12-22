import fs from "node:fs";
import path from "node:path";
import { pastClients } from "@/lib/site";

const EXTS = ["svg", "png", "webp", "jpg"];
const DIR = path.join(process.cwd(), "public", "img", "clients");

function logoSrc(file: string) {
  for (const ext of EXTS) if (fs.existsSync(path.join(DIR, `${file}.${ext}`))) return `/img/clients/${file}.${ext}`;
  return null;
}

/**
 * Logos moving left to right (Ernest, 22 Dec 2026). Spiritus comes first.
 * Only logos whose file exists are shown; the strip is hidden until at least one client logo is in place.
 */
export default function ClientStrip() {
  const logos = pastClients.flatMap((c) => {
    const src = logoSrc(c.file);
    return src ? [{ ...c, src }] : [];
  });
  if (!logos.some((l) => !l.partner)) return null;
  // Repeat so the row is wide enough to loop without a gap, then double it for the seamless loop.
  const base = Array.from({ length: Math.max(1, Math.ceil(8 / logos.length)) }, () => logos).flat();
  const row = [...base, ...base];
  return (
    <section className="section-tight clients-strip" aria-labelledby="clients-h">
      <div className="wrap"><h2 id="clients-h" style={{ fontSize: "1.3rem" }}>Organisations we have worked with</h2></div>
      <div className="marquee logo-marquee" aria-hidden="true">
        <ul style={{ animationDuration: `${Math.max(24, base.length * 4)}s` }}>
          {row.map((l, i) => (
            <li key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt="" loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
      {/* Shown instead of the moving row when the visitor has asked for reduced motion */}
      <ul className="logo-static wrap">
        {logos.map((l) => (
          <li key={l.file}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}
