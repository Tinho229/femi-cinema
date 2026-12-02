import { gsap } from "@/lib/gsap";
import { addTextReveal } from "@/lib/textReveal";

/* Durées en unités de timeline (1 unité = SCROLL_PER_UNIT % d'écran de scroll,
   voir ShowcaseLayer.tsx). */
export const GALLERY_TIMING = {
  enter: 1.8,
  hold: 1.25,
  rise: 1.65,
  exit: 1.8,
  overlap: 0.45,
} as const;

const CX = 440;
const CY = 300;
const RX = 350;
const RY = 280;
// Angles sur l'arc gauche (π = tout à gauche ; 2π/3 = haut/bas ; 4π/3 = opposé)
const START_ANGLE = (4 * Math.PI) / 3;
const END_ANGLE = (2 * Math.PI) / 3;

export function addGalleryTimeline(tl: gsap.core.Timeline, root: HTMLElement) {
  const layer = root.querySelector<HTMLElement>(".tg-layer");
  if (!layer) {
    return { showcaseAt: 0 };
  }

  const { enter, hold, rise, exit, overlap } = GALLERY_TIMING;
  const items = gsap.utils.toArray<HTMLElement>(".tg-dial__item", layer);
  const nums = gsap.utils.toArray<HTMLElement>(".tg-dial__num", layer);
  const orb = layer.querySelector<SVGCircleElement>(".tg-dial__orb");

  // 1. La section monte d'un seul bloc
  tl.fromTo(layer, { yPercent: 100 }, { yPercent: 0, duration: enter, ease: "power3.out" }, 0);
  tl.set(layer, { visibility: "visible" }, 0);

  addTextReveal(tl, layer.querySelector(".tg-left"), enter * 0.35, { duration: 0.85, amount: 0.7 });

  // État initial : item 0 et numéro 0 visibles, les autres masqués
  items.forEach((item, i) => {
    gsap.set(item, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 20 });
  });
  nums.forEach((num, i) => {
    gsap.set(num, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 16 });
  });

  const steps = Math.max(1, items.length - 1);
  const setOrbAt = (p: number) => {
    if (!orb) return;
    const angle = START_ANGLE + (END_ANGLE - START_ANGLE) * p;
    orb.setAttribute("cx", (CX + RX * Math.cos(angle)).toFixed(2));
    orb.setAttribute("cy", (CY + RY * Math.sin(angle)).toFixed(2));
  };
  setOrbAt(0);

  // 2. Au scroll : le cercle transparent glisse sur le périmètre et le chiffre + texte changent
  let t = enter + hold;

  items.slice(1).forEach((item, idx) => {
    const prev = items[idx];
    const num = nums[idx + 1];
    const prevNum = nums[idx];
    const progressState = { p: idx / steps };
    const nextP = (idx + 1) / steps;

    tl.to(
      progressState,
      {
        p: nextP,
        duration: rise,
        ease: "power2.inOut",
        onUpdate: () => setOrbAt(progressState.p),
      },
      t
    );

    tl.to(prev, { opacity: 0, y: -20, duration: rise * 0.45, ease: "power2.in" }, t);
    tl.fromTo(
      item,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: rise * 0.55, ease: "power2.out" },
      t + rise * 0.35
    );

    if (prevNum && num) {
      tl.to(prevNum, { opacity: 0, y: -16, duration: rise * 0.45, ease: "power2.in" }, t);
      tl.fromTo(
        num,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: rise * 0.55, ease: "power2.out" },
        t + rise * 0.35
      );
    }

    t += rise + hold;
  });

  // 3. Sortie vers le haut
  tl.to(layer, { yPercent: -100, duration: exit, ease: "power2.inOut" }, t);
  tl.set(layer, { visibility: "hidden" }, t + exit);

  return { showcaseAt: t + exit * overlap };
}
