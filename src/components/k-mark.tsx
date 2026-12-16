/**
 * « k » de kSuite : uniquement la lettre, tracée au trait avec le dégradé du titre (orange, rose, bleu de Qawet).
 * Évoque la lettre sans reprendre le logo ni les couleurs d'Infomaniak. Le texte « k » reste lisible pour les lecteurs d'écran et les moteurs.
 */
export function KMark() {
  return (
    <>
      <span className="sr-only">k</span>
      <svg className="k-mark" viewBox="0 0 22 28" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="k-mark-fill" gradientUnits="userSpaceOnUse" x1="3" y1="2" x2="19" y2="26">
            <stop offset="0" style={{ stopColor: "var(--warm)" }} />
            <stop offset="0.5" style={{ stopColor: "oklch(.61 .18 20)" }} />
            <stop offset="1" style={{ stopColor: "var(--primary)" }} />
          </linearGradient>
        </defs>
        <path d="M5.2 3v22M17.6 10.2L6 18.2M10.6 15.4L18 25" fill="none" stroke="url(#k-mark-fill)" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
}
