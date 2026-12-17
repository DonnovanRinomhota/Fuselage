import type { Metadata } from "next";
import { company, divisions, mapsHref, praz, supplyPages, type Faq, type SupplyPage } from "./site";

/** Canonical origin, e.g. https://www.fuselageresources.com (SITE_URL on Vercel). */
export const siteUrl = () =>
  (process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, "");

/** Page metadata with an exact title (no template suffix) and a self-referencing canonical. */
export function pageMeta(path: string, title: string, description: string, opts: { noindex?: boolean } = {}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path || "/" },
    openGraph: { title, description, url: path || "/" },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Site-wide organisation + website graph (SEO pack 3.1). No staff names: team decision, 13 Dec 2026. */
export function orgGraph() {
  const base = siteUrl();
  const org: Record<string, unknown> = {
    "@type": "LocalBusiness",
    "@id": `${base}/#org`,
    name: company.name,
    legalName: company.legalName,
    url: `${base}/`,
    logo: `${base}/img/logo-mark.png`,
    image: `${base}/img/logo.png`,
    description:
      "Fuselage Resources is a unified procurement and supply company in Norton, Zimbabwe. It gives government entities, institutions, contractors and farms one accountable point of contact for borehole drilling, construction materials and institutional food supply, from quotation to phased delivery.",
    slogan: company.slogan,
    foundingDate: company.foundingDate,
    identifier: [
      { "@type": "PropertyValue", propertyID: "Zimbabwe Companies Office entity number", value: company.entityNumber },
      { "@type": "PropertyValue", propertyID: "PRAZ supplier number", value: praz.supplierNumber },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: company.locality,
      addressRegion: company.region,
      addressCountry: "ZW",
    },
    telephone: company.phones.map((p) => p.replace(/\s/g, "")),
    email: company.email,
    areaServed: { "@type": "Country", name: "Zimbabwe" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fuselage Resources supply divisions",
      itemListElement: supplyPages.map((p) => ({ "@type": "OfferCatalog", name: p.schemaName, url: `${base}${p.path}` })),
    },
  };
  if (company.geo) {
    org.geo = { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng };
    org.hasMap = mapsHref();
  }
  if (company.sameAs.length) org.sameAs = company.sameAs;
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      { "@type": "WebSite", "@id": `${base}/#website`, url: `${base}/`, name: company.name, publisher: { "@id": `${base}/#org` } },
    ],
  };
}

export function serviceLd(p: SupplyPage) {
  const base = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.schemaName,
    serviceType: p.schemaType,
    url: `${base}${p.path}`,
    provider: { "@id": `${base}/#org` },
    areaServed: { "@type": "Country", name: "Zimbabwe" },
    audience: { "@type": "Audience", audienceType: p.audience },
  };
}

/** FAQPage JSON-LD built from the same array the page renders, so the text always matches word for word. */
export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Shared answers used on more than one page. */
export const sharedFaqs = {
  quote: {
    q: "How do I get a quotation from Fuselage Resources?",
    a: "Send a bill of quantities, material list, shopping list or tender schedule by email or WhatsApp. Fuselage confirms specifications, quotes, agrees lead times, delivers to site and follows up.",
  },
  tender: {
    q: "Does Fuselage Resources supply government tenders?",
    a: `Yes. Fuselage is registered with the Procurement Regulatory Authority of Zimbabwe (PRAZ), supplier ${praz.supplierNumber}, for ${praz.categories
      .map((c) => `${c.name.toLowerCase()} (${c.code})`)
      .join(", ")
      .replace(/, ([^,]*)$/, " and $1")}, and has supplied a town council and two public hospitals.`,
  },
} satisfies Record<string, Faq>;

/** Analytics division for a service slug (GA4 `division` parameter). */
export const divisionOf = (serviceSlug?: string) =>
  supplyPages.find((p) => serviceSlug && p.services.includes(serviceSlug))?.key ?? "general";

export const serviceName = (slug: string) => divisions.find((d) => d.slug === slug)?.name ?? slug;
