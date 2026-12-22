// Company content, taken from the Fuselage Resources company profile (Nov 2026).

export const company = {
  name: "Fuselage Resources",
  tagline: "Your needs, our priority",
  positioning: "Unified procurement solutions",
  summary:
    "Fuselage Resources is a procurement partner based in Norton, Zimbabwe. We source, quote and deliver what government entities, institutions, contractors, farmers and businesses need, from one point of contact.",
  phones: ["+263 773 239 084", "+263 712 821 973"],
  // Addresses on the domain forward to Webster's Outlook inbox (Porkbun email forwarding; Jolo, 15 Dec 2026).
  email: "enquiries@fuselageresources.com",
  tendersEmail: "tenders@fuselageresources.com",
  address: "5686 Knowe, Norton, Zimbabwe",
  // Facts from the SEO implementation pack (Spiritus, 14 Dec 2026), sourced from the Companies Office record.
  // Never publish directors' ID numbers or pages of the entity summary: only the entity number.
  legalName: "Fuselage Resources (Private) Limited",
  foundingDate: "2025-04-30",
  entityNumber: "41556A0642025",
  streetAddress: "5686 Knowe",
  locality: "Norton",
  region: "Mashonaland West",
  slogan: "One supplier. One process. Every essential.",
  whatsapp: "263773239084",
  // To fill in (SEO pack section 0): pin for 5686 Knowe, Norton, and the company's public profiles.
  // Pin at the premises, from Jolo (15 Dec 2026).
  geo: { lat: -17.914083, lng: 30.654026 } as null | { lat: number; lng: number },
  sameAs: [] as string[], // Google Business Profile, LinkedIn, Facebook URLs (Mako)
  vision:
    "To be the leading and most trusted supplier of essential goods and services in our region, contributing to sustainable development and improved livelihoods.",
  mission:
    "To deliver high-quality, affordable and reliable products and services, with a focus on customer satisfaction, innovation and community development.",
};

/** Google Maps link to the premises. */
export const mapsHref = () =>
  company.geo ? `https://www.google.com/maps/search/?api=1&query=${company.geo.lat},${company.geo.lng}` : "";

/** WhatsApp chat link with a prefilled message. */
export const whatsappHref = (topic = "") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Fuselage, I'd like a quote for ${topic || "..."}`)}`;

// PRAZ supplier registration. Internal only (Sofala compliance): Mako, 17 Dec: not shown on the public website.
// Certificates run to 31 Dec each year: update validUntil (and any category changes)
// when the new certificates arrive. Kept for internal use; not rendered on public pages.
export const praz = {
  supplierNumber: "PR2534168516",
  validUntil: "2026-12-31",
  categories: [
    { code: "SB003", name: "Borehole drilling" },
    { code: "GC007", name: "Construction materials" },
    { code: "GB003", name: "Butchery" },
    { code: "GV002", name: "Fresh produce" },
    { code: "GG003", name: "Groceries" },
  ],
};

export type TeamKey = "director" | "sales" | "operations";

// Role-based contacts only: no names or photos on the public site (team decision, 13 Dec 2026).
export const team: Record<TeamKey, { role: string; who: string; handles: string; email: string; phone: string }> = {
  director: { role: "Director", who: "our Director", handles: "Tenders and partnerships", email: "tenders@fuselageresources.com", phone: "+263 773 239 084" },
  sales: { role: "Sales & Marketing", who: "our sales team", handles: "Quotations and new accounts", email: "enquiries@fuselageresources.com", phone: "+263 773 239 084" },
  operations: { role: "Operations", who: "our operations team", handles: "Orders and deliveries", email: "enquiries@fuselageresources.com", phone: "+263 712 821 973" },
};

// Enquiry types and who handles them (profile, "Who to contact").
export const enquiryTypes = [
  { value: "quote", label: "A quotation", owner: "sales" as TeamKey },
  { value: "tender", label: "A tender or partnership", owner: "director" as TeamKey },
  { value: "account", label: "A new supply account", owner: "sales" as TeamKey },
  { value: "order", label: "An existing order or delivery", owner: "operations" as TeamKey },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

export type Division = {
  slug: string;
  name: string;
  short: string;
  strap: string;
  intro: string;
  listTitle: string;
  items: string[];
  extraTitle?: string;
  extra?: string[] | string;
  idealFor: string[];
  askTitle: string;
  ask: string;
};

export const divisions: Division[] = [
  {
    slug: "borehole-drilling",
    name: "Borehole drilling & water solutions",
    short: "Borehole drilling",
    strap: "Clean water for a healthier tomorrow",
    intro:
      "Professional borehole drilling for residential, commercial, agricultural and industrial use. Our technicians use modern equipment to deliver reliable, long-lasting water sources, and we coordinate the right rig and resources for each site.",
    listTitle: "Services",
    items: [
      "Borehole drilling, various depths and sizes",
      "Pump installation and maintenance",
      "Bulk water supply",
      "Water storage tanks, various sizes",
      "Water reticulation",
      "Project coordination: site access, scope and schedule",
    ],
    idealFor: ["Farms and agribusiness", "Schools and hospitals", "Local authorities", "Businesses and industry", "Property developers", "Private households"],
    askTitle: "Planning a borehole?",
    ask: "Share your site location, intended water use and storage needs. Site assessments, permits and testing are confirmed with you before work begins.",
  },
  {
    slug: "construction-materials",
    name: "Construction materials supply",
    short: "Construction materials",
    strap: "Building stronger communities",
    intro:
      "Construction and infrastructure materials for every size of project, from small developments to civil works and road construction. We work to your specifications, quantities, delivery location and schedule.",
    listTitle: "Products",
    items: [
      "River sand and pit sand",
      "Cement, various brands",
      "Timber",
      "Bricks",
      "Roofing tiles and sheets",
      "Culvert pipes",
      "Catmix",
      "Stable 60 for road construction",
      "Bitumen and other construction materials",
    ],
    idealFor: ["Government and councils", "Road contractors", "Building contractors", "Property developers", "Hardware resellers", "Individual builders"],
    askTitle: "Need a materials quote?",
    ask: "Send your bill of quantities or material list with grades, preferred brands, delivery address, required date and any tender documents.",
  },
  {
    slug: "butchery",
    name: "Butchery & meat products",
    short: "Butchery & meat",
    strap: "Fresh meat from our own butchery",
    intro:
      "Every cut comes directly from our own butchery. Our cold chain keeps products chilled or frozen as appropriate, hygienically handled and suitably packed, from the butchery to your kitchen.",
    listTitle: "Meat products",
    items: ["Beef", "Pork", "Chicken", "Lamb", "Goat", "Processed meat products"],
    extraTitle: "Cold chain commitment",
    extra:
      "Chilled or frozen storage as appropriate, hygienic handling, suitable packaging and coordinated delivery.",
    idealFor: ["Institutional kitchens", "Schools and hospitals", "Hotels and restaurants", "Caterers and events", "Retailers", "Households"],
    askTitle: "Supplying an institution?",
    ask: "We agree product type, temperature requirements, packaging, quantities, delivery frequency and food-safety documentation with you before the first delivery.",
  },
  {
    slug: "fresh-produce",
    name: "Fruit & vegetables",
    short: "Fruit & vegetables",
    strap: "Fresh produce, sourced and handled with care",
    intro:
      "Fresh fruit and vegetables for individuals, institutions and businesses, from daily needs to bulk supply, sourced from trusted growers and suppliers.",
    listTitle: "Fresh produce",
    items: ["Tomatoes", "Potatoes", "Onions", "Carrots", "Cabbage", "Green vegetables", "Apples, bananas and citrus", "Other seasonal produce"],
    idealFor: ["Schools and hospitals", "Hotels and restaurants", "Caterers and events", "Retailers", "Households"],
    askTitle: "Ordering in bulk?",
    ask: "Send your shopping list or tender schedule. Pack sizes, substitutions and delivery days are agreed in advance for institutional orders.",
  },
  {
    slug: "groceries",
    name: "Groceries & provisions",
    short: "Groceries & provisions",
    strap: "Everyday essentials, one supply partner",
    intro:
      "A full range of groceries and household provisions alongside our fresh produce, so institutions can place one order with one supplier.",
    listTitle: "Groceries & provisions",
    items: ["Maize meal", "Wheat flour", "Cooking oil", "Sugar", "Rice", "Tea and coffee", "Tinned foods and beverages", "Household essentials"],
    idealFor: ["Government entities", "Schools and hospitals", "Churches and NGOs", "Corporates", "Households"],
    askTitle: "Ordering in bulk?",
    ask: "Send your shopping list or tender schedule. Brands, pack sizes, expiry dates, substitutions and delivery days are agreed in advance for institutional orders.",
  },
];

export const clientGroups = [
  { name: "Government entities", who: "Ministries, departments and local authorities", href: "/sectors/government-and-councils" },
  { name: "Institutions", who: "Schools, hospitals, churches, NGOs and corporates", href: "/sectors/schools-and-hospitals" },
  { name: "Contractors & construction", who: "Infrastructure, road and building projects", href: "/sectors/contractors" },
  { name: "Agricultural sector", who: "Farmers, co-operatives and agribusinesses", href: "/sectors/farms" },
  { name: "Private individuals", who: "Households, farmers and entrepreneurs", href: "" },
];

export type Faq = { q: string; a: string };

/**
 * The three supply pages (SEO pack structure). Food combines butchery, fresh produce and groceries.
 * `services` lists the division slugs shown on each page; anchors on the food page use the same slugs.
 */
export type SupplyPage = {
  path: string;
  key: "water" | "construction" | "food";
  nav: string;
  title: string;
  h1: string;
  description: string;
  lede: string;
  services: string[];
  schemaName: string;
  schemaType: string;
  audience: string;
  faqs: Faq[];
};

export const supplyPages: SupplyPage[] = [
  {
    path: "/borehole-drilling",
    key: "water",
    nav: "Borehole drilling & water",
    title: "Borehole Drilling in Norton & Harare | Fuselage Resources",
    h1: "Borehole drilling, pumps and storage, permits handled first",
    description: "Borehole siting, drilling, pumps and storage tanks in Norton, Harare and beyond, with permits confirmed before work starts. Request a borehole quote.",
    lede: "Siting, drilling, pumps, storage tanks and reticulation for farms, schools, hospitals, councils, businesses and homes.",
    services: ["borehole-drilling"],
    schemaName: "Borehole drilling and water solutions",
    schemaType: "Borehole siting, casing, drilling, pump installation, water storage and reticulation",
    audience: "Farms, schools, hospitals, local authorities, developers",
    faqs: [
      { q: "Do I need a permit to drill a borehole in Zimbabwe?", a: "Yes. The Water Act requires written Authority to Drill from the sub-catchment council before drilling, and an abstraction permit for most non-domestic water use. Fuselage Resources confirms the site assessment, permits and testing with you before work starts." },
      { q: "What do I need to send for a borehole quote?", a: "Your site location, how the water will be used and the storage you need. Fuselage Resources confirms the site assessment, permits and testing before quoting the work." },
    ],
  },
  {
    path: "/construction-materials",
    key: "construction",
    nav: "Construction & road materials",
    title: "Sand, Cement & Road Materials Supply | Fuselage Resources",
    h1: "Construction and road materials, to your spec and site",
    description: "River and pit sand, cement, bricks, culvert pipes, bitumen and Stable 60, delivered to your site and specification from Norton. Request a materials quote.",
    lede: "From small developments to civil works and road construction, supplied to your specifications, quantities, site and schedule.",
    services: ["construction-materials"],
    schemaName: "Construction and road materials supply",
    schemaType: "River and pit sand, cement, bricks, timber, roofing, culvert pipes, catmix, Stable 60, bitumen",
    audience: "Councils, road and building contractors, developers, hardware resellers",
    faqs: [],
  },
  {
    path: "/institutional-food-supply",
    key: "food",
    nav: "Institutional food supply",
    title: "Bulk Meat, Produce & Groceries for Institutions | Fuselage",
    h1: "Meat from our own butchery, produce and provisions in bulk",
    description: "Meat from our own butchery, fresh produce and groceries in bulk for schools, hospitals and caterers, with cold-chain delivery. Request a supply quote.",
    lede: "One supplier for the kitchen: meat from our own butchery, fresh fruit and vegetables, and groceries and provisions, delivered together.",
    services: ["butchery", "fresh-produce", "groceries"],
    schemaName: "Institutional food supply",
    schemaType: "Beef, pork, chicken, lamb, goat and processed meat from own butchery; fresh produce; groceries and provisions",
    audience: "Schools, hospitals, caterers, hotels, institutions",
    faqs: [
      { q: "Can Fuselage Resources supply meat to schools and hospitals?", a: "Yes, from its own butchery, chilled or frozen through its cold chain. Product, temperature, packaging, delivery frequency and food-safety documents are agreed before the first delivery." },
    ],
  },
];

/** Where each of the five services lives on the site. */
export function serviceHref(slug: string) {
  const page = supplyPages.find((p) => p.services.includes(slug));
  if (!page) return "/#services";
  return page.services.length > 1 ? `${page.path}#${slug}` : page.path;
}

export type Sector = {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  lede: string;
  needs: { page: SupplyPage["key"]; text: string }[];
  note?: string;
};

export const sectors: Sector[] = [
  {
    slug: "government-and-councils",
    name: "Government and councils",
    title: "Supply for Councils & Government in Zimbabwe | Fuselage",
    h1: "Everything councils and ministries procure, from one supplier",
    description: "Road materials, boreholes and provisions for ministries and councils, from one PRAZ-registered supplier with phased delivery. Request a quote.",
    lede: "Ministries, departments and local authorities buy road materials, boreholes and provisions through tenders and framework agreements. We quote against your schedule and deliver in phases.",
    needs: [
      { page: "construction", text: "Stable 60, bitumen, culvert pipes, sand, cement and bricks for roads and public works." },
      { page: "water", text: "Boreholes, pumps, storage tanks and reticulation for communities, clinics and offices." },
      { page: "food", text: "Meat, fresh produce and groceries for institutions and events." },
    ],
    note: "We are PRAZ-registered and work alongside procurement teams on tender requirements.",
  },
  {
    slug: "schools-and-hospitals",
    name: "Schools and hospitals",
    title: "Supply for Schools & Hospitals in Zimbabwe | Fuselage",
    h1: "Everything schools and hospitals procure, from one supplier",
    description: "Boreholes, building materials, meat, produce and groceries for schools and hospitals in Zimbabwe, from one PRAZ-registered supplier. Request a quote.",
    lede: "Kitchens, wards, hostels and buildings all need supplying. One order, one contact and one delivery plan instead of several suppliers.",
    needs: [
      { page: "food", text: "Meat from our own butchery, fresh produce and groceries, with temperature, packaging and delivery days agreed in advance." },
      { page: "water", text: "Boreholes, pumps and storage tanks for a reliable water supply." },
      { page: "construction", text: "Cement, bricks, sand, timber and roofing for maintenance and new buildings." },
    ],
  },
  {
    slug: "contractors",
    name: "Contractors",
    title: "Supply for Road & Building Contractors | Fuselage",
    h1: "Materials for road and building contractors, on schedule",
    description: "Sand, cement, bricks, culverts, bitumen and Stable 60 for road and building contractors, delivered on your schedule from Norton. Request a quote.",
    lede: "Send your bill of quantities and programme. We confirm grades and brands, quote, and deliver to site in the phases your works need.",
    needs: [
      { page: "construction", text: "River and pit sand, cement, bricks, timber, roofing, culvert pipes, catmix, Stable 60 and bitumen." },
      { page: "water", text: "Bulk water supply and boreholes for site and camp needs." },
      { page: "food", text: "Provisions for site camps and crews." },
    ],
  },
  {
    slug: "farms",
    name: "Farms and agribusiness",
    title: "Boreholes & Supplies for Farms in Zimbabwe | Fuselage",
    h1: "Water and building supply for farms and agribusiness",
    description: "Borehole drilling, pumps, water tanks and building materials for farms and agribusiness across Zimbabwe, from one supplier in Norton. Request a quote.",
    lede: "Water first: siting, drilling, pumps and storage, with permits confirmed before work starts. Then the materials for sheds, housing and storage.",
    needs: [
      { page: "water", text: "Borehole drilling, pump installation and maintenance, storage tanks and reticulation." },
      { page: "construction", text: "Cement, bricks, sand, timber and roofing for farm buildings." },
      { page: "food", text: "Groceries and provisions for farm workers." },
    ],
  },
];

export const process = [
  { title: "Request", body: "You send us your requirements, bill of quantities or tender schedule." },
  { title: "Quotation", body: "We confirm specifications and provide a competitive quote." },
  { title: "Order confirmation & payment", body: "We confirm your order or purchase order, lead times and payment terms, whether you pay upfront or after delivery." },
  { title: "Delivery", body: "We deliver on time to your location, including phased deliveries." },
];

// Logo strip on the homepage (Ernest, #fuselage 22 Dec 2026: Webster's clients, logos only; Spiritus first; moves right to left).
// Each logo is a file in public/img/clients/<file>.(png|svg|webp|jpg). A logo only shows once its file exists,
// Spiritus shows straight away; client logos join as their files are added.
export type LogoItem = { name: string; file: string; partner?: boolean };
export const pastClients: LogoItem[] = [
  { name: "Spiritus Agentic Solutions", file: "spiritus", partner: true },
  { name: "Ministry of Local Government and Public Works", file: "ministry-local-government" },
  { name: "ZIMDEF (Harare, Mutare and Gweru)", file: "zimdef" },
  { name: "ZESA National Training Centre", file: "zesa" },
  { name: "Concession District Hospital", file: "concession-district-hospital" },
  { name: "Mpilo Central Hospital", file: "mpilo-central-hospital" },
  { name: "Chiredzi Town Council", file: "chiredzi-town-council" },
];

// Plain-language search phrases clients use (call, 13 Dec 2026). Used in page metadata.
export const keywords = [
  "unified procurement solutions",
  "procurement services Zimbabwe",
  "tender supplier Zimbabwe",
  "help with tender application Zimbabwe",
  "construction materials supplier Harare",
  "borehole drilling Zimbabwe",
  "institutional food supplier Zimbabwe",
  "groceries supplier for schools and hospitals Zimbabwe",
  "Norton supplier",
];
