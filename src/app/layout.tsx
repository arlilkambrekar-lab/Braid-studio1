import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import "./globals.css";
const title = "Braid Studio | Hair Braiding Studio in Hubli";
const description = "Appointment-only hair braiding in Hubli: cornrows, box braids and creative hairstyles. Book through WhatsApp.";
export const metadata: Metadata = { metadataBase: new URL(SITE), title, description, alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Braid Studio", locale: "en_IN", type: "website" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400..700&family=Jost:wght@300..600&display=swap" /></head>
    <body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "HairSalon", name: "Braid Studio", url: SITE, telephone: "+919353127173", address: { "@type": "PostalAddress", addressLocality: "Hubli", addressRegion: "Karnataka", addressCountry: "IN" } }) }} /></body></html>;
}
