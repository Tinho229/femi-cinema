import type { Metadata, Viewport } from "next";
import { body, display } from "@/lib/fonts";
import ReservationButton from "@/components/ReservationButton";

import "./globals.css";
import "./typography.css";

import { SITE_URL } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";

const SHARE = "Avant-première exclusive du film Fèmi le 22 décembre 2026 à 19h, Hôtel Mavilla, Cotonou. Réservez vos places en ligne.";

const EVENT = {
  "@context": "https://schema.org",
  "@type": "ScreeningEvent",
  name: "FÈMI — Avant-première",
  startDate: "2026-12-22T19:00:00+01:00",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "fr",
  image: `${SITE_URL}/images/footer/main.jpg`,
  workPresented: { "@type": "Movie", name: "Fèmi", productionCompany: { "@type": "Organization", name: "AZAH Production" } },
  location: {
    "@type": "Place",
    name: "Hôtel Mavilla",
    address: { "@type": "PostalAddress", streetAddress: "Akpakpa (Lom-Nava)", addressLocality: "Cotonou", addressCountry: "BJ" },
  },
  offers: [
    ["Standard", 5000],
    ["VIP", 10000],
    ["Prestige", 15000],
  ].map(([name, price]) => ({ "@type": "Offer", name, price, priceCurrency: "XOF", url: SITE_URL, availability: "https://schema.org/InStock" })),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",
  description: "Sènan, une femme profondément amoureuse d’Ola, voit sa vie basculer lorsque son mari devient violent et la dépouille de ses biens avant de la chasser, elle et ses enfants, de leur foyer. Confrontée à la précarité, elle lutte pour survivre. Témoin de la souffrance de sa mère, Fèmi, 11 ans, décide de retrouver son père pour réclamer justice et récupérer ce qui leur a été injustement pris. Une histoire de courage, de résilience et de reconquête.",
  icons: {
    icon: '/images/footer/main.jpg',
    apple: '/images/footer/main.jpg',
    
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "FÈMI",
    title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",
    description: SHARE,
    images: [
      { url: "/images/og-femi.jpg", width: 1200, height: 630, alt: "Affiche du film Fèmi, avant-première le 22 décembre 2026 à l'Hôtel Mavilla, Cotonou" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",
    description: SHARE,
    images: ["/images/og-femi.jpg"],
  },
};


  

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body className={`${display.variable} ${body.variable} ${body.className}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENT) }} />
        {children}
        <ReservationButton />
        <Analytics />
      </body>
    </html>
  );
}
