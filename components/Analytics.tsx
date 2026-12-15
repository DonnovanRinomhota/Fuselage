"use client";
import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Google Analytics 4 (SEO pack section 5). Off unless NEXT_PUBLIC_GA4_ID is set on Vercel.
 * Events: generate_lead (sent by the enquiry form), whatsapp_click, phone_click, email_click.
 * Mark generate_lead and whatsapp_click as key events in GA4.
 */
const RAW = process.env.NEXT_PUBLIC_GA4_ID || "";
const GA_ID = /^G-[A-Z0-9]+$/.test(RAW) ? RAW : "";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}

const pathDivision = (path: string) =>
  path.startsWith("/borehole-drilling") ? "water"
  : path.startsWith("/construction-materials") ? "construction"
  : path.startsWith("/institutional-food-supply") ? "food"
  : "general";

export function track(event: string, params: Record<string, string> = {}) {
  if (!GA_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, { page_path: window.location.pathname, division: pathDivision(window.location.pathname), ...params });
}

export default function Analytics() {
  const path = usePathname() || "";
  const off = !GA_ID || path.startsWith("/portal"); // never track the private staff portal
  useEffect(() => {
    if (off) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const division = a.dataset.division;
      const extra: Record<string, string> = division ? { division } : {};
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", extra);
      else if (href.startsWith("tel:")) track("phone_click", extra);
      else if (href.startsWith("mailto:")) track("email_click", extra);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [off]);

  if (off) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
