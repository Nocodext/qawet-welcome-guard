/**
 * « k » de kSuite en pastille : un carré aux coins arrondis au dégradé du titre (orange vers bleu de Qawet) et un k tracé à la main, géométrique.
 * Évoque la lettre, sans reprendre le logo ni les couleurs d'Infomaniak. Le texte « k » reste lisible pour les lecteurs d'écran et les moteurs.
 */
export function KMark() {
  return (
    <>
      <span className="sr-only">k</span>
      <svg className="k-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="k-mark-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--warm)" }} />
            <stop offset="0.55" style={{ stopColor: "oklch(.61 .18 20)" }} />
            <stop offset="1" style={{ stopColor: "var(--primary)" }} />
          </linearGradient>
          <linearGradient id="k-mark-shine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".28" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#k-mark-fill)" />
        <rect width="32" height="32" rx="9" fill="url(#k-mark-shine)" />
        <path d="M11.5 7.5v17M21.5 8.5l-10 8.5M14.8 15.2l7.2 9.3" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
}
