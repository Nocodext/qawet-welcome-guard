import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import logo from '@/assets/qawet-logo.png';
import { Button } from '@/components/ui/button';
import { InstallButton } from '@/components/install-button';
import { ContactLink } from '@/components/contact-link';
import { ThemeToggle } from "./theme-toggle";

export function Brand() {
  return <div className="brand"><Link to="/" className="brand-link" aria-label="Qawet, accueil"><img src={logo} width="43" height="43" alt="" /><span className="wordmark">Qawet</span></Link><a className="signature" href="https://nocodext.studio" target="_blank" rel="noopener noreferrer">by nocod<span className="signature-ext">ext</span>.studio</a></div>;
}
export function Header() {
  return <><a href="#contenu" className="skip-link">Aller au contenu</a><header className="container site-nav"><Brand /><nav className="nav-links" aria-label="Navigation principale"><Link className="nav-item" to="/" hash="fonctions">Fonctions</Link><Link className="nav-item" to="/nouveautes">Nouveautés</Link><Link className="nav-item" to="/privacy">Confidentialité</Link><ContactLink className="nav-item" /><ThemeToggle /><InstallButton compact /></nav></header></>;
}
export function Footer() {
  return <footer className="footer container"><div className="footer-top"><Brand /><div className="footer-links"><Link to="/privacy">Confidentialité</Link><Link to="/support">Support</Link><ContactLink showAddress label="Contact">{" "}<ArrowUpRight size={12} className="inline" /></ContactLink></div></div><div className="footer-bottom"><p>Qawet est un produit indépendant, non affilié à Infomaniak. kSuite, kChat, kMail et Infomaniak sont des marques de leurs propriétaires.</p><span>© 2026 Qawet</span></div></footer>;
}
export function NotifyButton({ children = 'Les nouveautés par e-mail' }: { children?: React.ReactNode }) {
  return <Button asChild variant="outline" className="cta updates-button"><Link to="/" hash="restez-informe">{children}<ArrowRight /></Link></Button>;
}
