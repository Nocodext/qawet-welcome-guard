import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import logo from '@/assets/qawet-logo.png';
import { Button } from '@/components/ui/button';
import { InstallButton } from '@/components/install-button';
import { ContactLink } from '@/components/contact-link';
import { ThemeToggle } from "./theme-toggle";
import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';

/** Prononciation en alphabet phonétique, avec un bouton qui la fait entendre (peu de gens lisent l'API : l'oreille tranche). */
function Pronunciation() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const root = useRef<HTMLSpanElement | null>(null);
  const raf = useRef(0);
  const [playing, setPlaying] = useState(false);
  // --p (0 à 100) : avancement de la lecture, lu par le liseré et par la phonétique ; il suit la position du son, pas un chronomètre à part
  const follow = () => {
    const a = audio.current;
    if (a && root.current && a.duration > 0) {
      const p = (a.currentTime / a.duration) * 100;
      root.current.style.setProperty('--p', String(p));
      root.current.style.setProperty('--tri', String(100 - Math.abs(2 * p - 100))); // 0 → 100 → 0 : aller-retour terne / lumineux
    }
    raf.current = requestAnimationFrame(follow);
  };
  const stop = () => { cancelAnimationFrame(raf.current); root.current?.style.removeProperty('--p'); root.current?.style.removeProperty('--tri'); setPlaying(false); };
  const play = () => {
    if (!audio.current) {
      audio.current = new Audio('/qawet-prononciation.mp3');
      audio.current.addEventListener('ended', stop);
      audio.current.addEventListener('pause', stop);
    }
    const a = audio.current;
    a.currentTime = 0;
    root.current?.style.setProperty('--p', '0');
    void a.play().then(() => { setPlaying(true); cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(follow); }).catch(() => undefined);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return <span className="pron" ref={root}><span className="pron-sep" aria-hidden="true" /><button type="button" className="pron-ipa" data-playing={playing || undefined} lang="fr-fonipa" onClick={play} aria-label="Écouter la prononciation de Qawet" title="Écouter">/kawɛt/</button><button type="button" className="pron-play" data-playing={playing || undefined} onClick={play} aria-label="Écouter la prononciation de Qawet" title="Écouter"><Volume2 size={19} aria-hidden="true" />{playing && <span className="pron-ring" aria-hidden="true" />}</button></span>;
}

export function Brand({ pronounce = false }: { pronounce?: boolean }) {
  return <div className="brand"><Link to="/" className="brand-link" aria-label="Qawet, accueil"><img src={logo} width="43" height="43" alt="" /><span className="wordmark">Qawet</span></Link>{pronounce && <Pronunciation />}<a className="signature" href="https://nocodext.studio" target="_blank" rel="noopener noreferrer">by nocod<span className="signature-ext">ext</span>.studio</a></div>;
}
export function Header() {
  return <><a href="#contenu" className="skip-link">Aller au contenu</a><header className="container site-nav"><Brand pronounce /><nav className="nav-links" aria-label="Navigation principale"><Link className="nav-item" to="/" hash="fonctions">Fonctions</Link><Link className="nav-item" to="/nouveautes">Nouveautés</Link><Link className="nav-item" to="/privacy">Confidentialité</Link><ContactLink className="nav-item" /><ThemeToggle /><InstallButton compact /></nav></header></>;
}
export function Footer() {
  return <footer className="footer container"><div className="footer-top"><Brand /><div className="footer-links"><Link to="/privacy">Confidentialité</Link><Link to="/support">Support</Link><ContactLink showAddress label="Contact">{" "}<ArrowUpRight size={12} className="inline" /></ContactLink></div></div><div className="footer-bottom"><p>Qawet est un produit indépendant, non affilié à Infomaniak. kSuite, kChat, kMail et Infomaniak sont des marques de leurs propriétaires.</p><span>© 2026 Qawet</span></div></footer>;
}
export function NotifyButton({ children = 'Les nouveautés par e-mail' }: { children?: React.ReactNode }) {
  return <Button asChild variant="outline" className="cta updates-button"><Link to="/" hash="restez-informe">{children}<ArrowRight /></Link></Button>;
}
