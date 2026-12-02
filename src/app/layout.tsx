import type { Metadata, Viewport } from "next";
import { body, display } from "@/lib/fonts";
import ReservationButton from "@/components/ReservationButton";

import "./globals.css";
import "./typography.css";


import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://femi-cinema.vercel.app"),

  title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",

  description:
    "Sènan, une femme profondément amoureuse d’Ola, voit sa vie basculer lorsque son mari devient violent et la dépouille de ses biens avant de la chasser, elle et ses enfants, de leur foyer. Confrontée à la précarité, elle lutte pour survivre. Témoin de la souffrance de sa mère, Fèmi, 11 ans, décide de retrouver son père pour réclamer justice et récupérer ce qui leur a été injustement pris. Une histoire de courage, de résilience et de reconquête.",

  icons: {
    icon: "/images/footer/main.jpg",
    apple: "/images/footer/main.jpg",
  },

  openGraph: {
    type: "website",
    url: "https://femi-cinema.vercel.app/",
    siteName: "FÈMI",
    locale: "fr_FR",

    title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",

    description:
      "Sènan, une femme profondément amoureuse d’Ola, voit sa vie basculer lorsque son mari devient violent et la dépouille de ses biens avant de la chasser, elle et ses enfants, de leur foyer. Confrontée à la précarité, elle lutte pour survivre. Témoin de la souffrance de sa mère, Fèmi, 11 ans, décide de retrouver son père pour réclamer justice et récupérer ce qui leur a été injustement pris. Une histoire de courage, de résilience et de reconquête.",

    images: [
      {
        url: "https://femi-cinema.vercel.app/images/footer/main.jpg",
        width: 1200,
        height: 630,
        alt: "Affiche officielle du film FÈMI",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FÈMI — Avant-première, 22 décembre 2026, Cotonou",
    description:
      "Une histoire de courage, de résilience et de reconquête.",
    images: [
      "https://femi-cinema.vercel.app/images/footer/main.jpg",
    ],
  },

  other: {
    "fb:app_id": "TON_FACEBOOK_APP_ID",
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
        {children}
        <ReservationButton />
      </body>
    </html>
  );
}
