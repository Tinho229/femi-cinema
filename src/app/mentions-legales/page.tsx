import type { Metadata } from "next";
import Link from "next/link";
import { footerData } from "@/components/ContactFooter/footerData";

export const metadata: Metadata = {
  title: "Mentions légales — FÈMI",
  alternates: { canonical: "/mentions-legales" },
};

const SECTIONS = [
  {
    title: "Éditeur du site",
    body: [
      "AZAH Production, société de production du film Fèmi.",
      "Responsable de la publication : AGOÏ Ingrid.",
      `Contact : ${footerData.reservationPhone}, azaproduction8@gmail.com`,
    ],
  },
  {
    title: "Conception et réalisation",
    body: ["LEBIATECH"],
    link: { href: footerData.site.href, label: "lebiatech.com" },
  },
  {
    title: "Hébergement",
    body: ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis."],
    link: { href: "https://vercel.com", label: "vercel.com" },
  },
  {
    title: "Réservations et données personnelles",
    body: [
      "Le site n'enregistre aucune donnée. Le formulaire de réservation prépare un message que vous envoyez vous-même sur WhatsApp au numéro de réservation ; les informations saisies (nom, nombre de places, mode de paiement et de retrait) ne servent qu'à traiter votre réservation.",
      "La carte de l'Hôtel Mavilla est fournie par Google Maps, qui peut déposer ses propres cookies lors de son affichage.",
    ],
  },
  {
    title: "Propriété intellectuelle",
    body: [
      "Le film Fèmi, son affiche, ses photos et ses textes appartiennent à AZAH Production. Toute reproduction sans autorisation est interdite.",
    ],
  },
];

export default function MentionsLegales() {
  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-6 py-16 text-[#f4f1ea]">
      <Link href="/" className="text-sm text-[#e8d5a3] hover:underline">
        ← Retour au site du film
      </Link>
      <h1 className="tx-display mt-8 text-4xl">Mentions légales</h1>
      {SECTIONS.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-lg font-semibold text-[#e8d5a3]">{s.title}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 leading-relaxed text-white/85">
              {p}
            </p>
          ))}
          {s.link ? (
            <a href={s.link.href} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-[#e8d5a3] hover:underline">
              {s.link.label} ↗
            </a>
          ) : null}
        </section>
      ))}
    </main>
  );
}
