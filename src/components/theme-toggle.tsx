import { Moon, Sun } from "lucide-react";

const KEY = "qawet-theme";

/** Bascule clair / sombre. Le thème initial (choix mémorisé, sinon réglage du système) est posé avant l'affichage par le script de __root.tsx. */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch { /* stockage indisponible : le choix ne sera pas mémorisé */ }
  };
  // Les deux icônes sont rendues et le CSS affiche la bonne : pas de décalage entre le rendu serveur et le navigateur
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Basculer entre le thème clair et le thème sombre" title="Thème clair / sombre">
      <Moon className="icon-moon" aria-hidden="true" />
      <Sun className="icon-sun" aria-hidden="true" />
    </button>
  );
}
