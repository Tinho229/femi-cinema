import { HERO_BLUR, HERO_DIM } from "@/lib/showcaseState";
import {
  GALLERY_EYEBROW,
  GALLERY_TITLE,
  TESTIMONIALS,
} from "./testimonials";
import "./TransformationGallery.css";

export function TransformationGallery() {
  return (
    <div className="tg-layer">
      <div className="tg-bg" aria-hidden="true">
        <img
          src="/images/hero.webp"
          alt="Fèmi — affiche du film"
          loading="lazy"
          decoding="async"
          style={{ filter: `blur(${HERO_BLUR}px)`, transform: "scale(1.08)" }}
        />
        <div className="tg-bg__dim" style={{ opacity: 1 - HERO_DIM }} />
      </div>

      <div className="tg-inner">
        <div className="tg-left">
          <p className="tg-eyebrow !font-bold ">
            <i aria-hidden="true" />
            {GALLERY_EYEBROW}
          </p>

          <h2 className="tg-title !font-semibold ">
            {GALLERY_TITLE.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>

          <p className="tg-lead !font-medium ">
            Le 22 Décembre, découvre avec
            <br />
            Nous le <strong>retour glorieux de Fèmi </strong>.
          </p>
        </div>

        <div className="tg-dial">
          {/* Demi-cercle occupant ~85 % de la hauteur avec cercle transparent sur son périmètre */}
          <svg
            className="tg-dial__svg"
            viewBox="0 0 460 600"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {/* Arc demi-cercle élargi vers la gauche (centre x=440, y=300, rx=350, ry=280) */}
            <path
              d="M 440 20 A 350 280 0 0 0 440 580"
              fill="none"
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth="1.5"
            />
            {/* Repères discrets pour les 3 témoignages sur l'arc */}
            <circle cx="265" cy="57.5" r="3.5" fill="rgba(255, 255, 255, 0.45)" />
            <circle cx="90" cy="300" r="3.5" fill="rgba(255, 255, 255, 0.45)" />
            <circle cx="265" cy="542.5" r="3.5" fill="rgba(255, 255, 255, 0.45)" />

            {/* Cercle transparent visible par ses bords qui glisse sur le périmètre */}
            <circle
              className="tg-dial__orb"
              cx="265"
              cy="57.5"
              r="16"
              fill="transparent"
              stroke="#ffffff"
              strokeWidth="2"
            />
          </svg>

          {/* Numéro à l'extérieur du demi-cercle (haut gauche) */}
          <div className="tg-dial__nums" aria-hidden="true">
            {TESTIMONIALS.map((item, i) => (
              <div key={`num-${item.name}-${i}`} className="tg-dial__num">
                {String(i + 1).padStart(2, "0")}
                <span> / {String(TESTIMONIALS.length).padStart(2, "0")}</span>
              </div>
            ))}
          </div>

          {/* À l'intérieur du demi-cercle : uniquement les textes, bien décollés du contour */}
          <div className="tg-dial__center">
            {TESTIMONIALS.map((item, i) => (
              <article key={`${item.name}-${i}`} className="tg-dial__item">
                <p className="tg-name !font-semibold ">{item.name}</p>

                <p className="tg-quote">“{item.quote}”</p>

                <dl className="tg-meta">
                  <div>
                    <dt className="!font-semibold ">Focus :</dt>
                    <dd>{item.program}</dd>
                  </div>
                  <div>
                    <dt className="!font-semibold " >Impact :</dt>
                    <dd>{item.result}</dd>
                  </div>
                  <div>
                    <dt className="!font-semibold ">Initiative :</dt>
                    <dd>{item.duration}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
