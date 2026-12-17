import { useEffect, useRef, type ReactNode } from 'react';

type Step = { title: ReactNode; text: ReactNode };

/**
 * Rappel en trois étapes : panneau avec légende, pastilles numérotées, pipes entre les colonnes et flèches esquissées d'une pastille à la suivante.
 * Les flèches se dessinent une seule fois, quand le panneau entre à l'écran (pas d'animation avec « réduire les animations » : elles sont alors fixes).
 */
export function Steps({ legend, steps }: { legend: string; steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.setAttribute('data-armed', ''); // les flèches se cachent, prêtes à être dessinées
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { el.setAttribute('data-drawn', ''); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={root} className="steps" role="group" aria-label={legend}>
      <span className="steps-legend" aria-hidden="true">{legend}</span>
      {steps.map((step, i) => (
        <div key={i}>
          <span className="step-number">{i + 1}</span>
          {i < steps.length - 1 && (
            <svg className="step-arrow" style={{ '--i': i } as React.CSSProperties} viewBox="0 0 260 34" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              {/* Deux passes légèrement décalées : le trait reste à main levée, sans régularité mécanique */}
              <path className="draw" pathLength="1" d="M3 27 C38 9, 66 3, 112 6 S 196 12, 246 25" />
              <path className="draw draw--echo" pathLength="1" d="M5 29 C44 12, 74 7, 118 9 S 200 15, 244 26" />
              <path className="draw draw--head" pathLength="1" d="M234 14 C240 19, 244 23, 248 26 C 242 27, 236 29, 229 33" />
            </svg>
          )}
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
      ))}
    </div>
  );
}
