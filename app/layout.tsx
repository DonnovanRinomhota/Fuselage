import type { Metadata } from "next";
import "./globals.css";
import { keywords } from "@/lib/site";
import { orgGraph, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";

const TITLE = "Fuselage Resources | Procurement & Supply, Norton Zimbabwe";
const DESCRIPTION =
  "Fuselage Resources in Norton: one supplier of borehole drilling, construction materials and bulk food for institutions and farms. Request a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: TITLE, template: "%s | Fuselage Resources" },
  description: DESCRIPTION,
  keywords,
  icons: { icon: "/img/logo.png" },
  openGraph: { type: "website", siteName: "Fuselage Resources", title: TITLE, description: DESCRIPTION, locale: "en_ZW" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={orgGraph()} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
