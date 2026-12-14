import type { Metadata } from "next";
import "./globals.css";
import { keywords } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: "Fuselage Resources | Unified procurement solutions in Zimbabwe", template: "%s | Fuselage Resources" },
  description:
    "Fuselage Resources is a procurement partner in Norton, Zimbabwe: tender supply, construction materials, borehole drilling, meat, fresh produce and groceries for government, institutions and businesses.",
  keywords,
  icons: { icon: "/img/logo.png" },
  openGraph: {
    type: "website",
    siteName: "Fuselage Resources",
    title: "Fuselage Resources | Unified procurement solutions in Zimbabwe",
    description: "Tender supply, construction materials, borehole drilling and food supply from one procurement partner in Zimbabwe.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
