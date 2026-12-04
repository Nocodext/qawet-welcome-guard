import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import logo from '@/assets/qawet-logo.png';
import { Button } from '@/components/ui/button';

export function Brand() {
  return <Link to="/" className="brand" aria-label="Qawet, accueil"><img src={logo} width="43" height="43" alt="" /><span><span className="wordmark">Qawet</span><span className="signature">by nocodext.studio</span></span></Link>;
}
export function Header() {
  return <><a href="#contenu" className="skip-link">Aller au contenu</a><header className="container site-nav"><Brand /><nav className="nav-links" aria-label="Navigation principale"><Link className="nav-item" to="/" hash="fonctions">Fonctions</Link><Link className="nav-item" to="/" hash="confidentialite">Confidentialité</Link><Button asChild><Link to="/" hash="restez-informe">Être prévenu <ArrowUpRight size={15} /></Link></Button></nav></header></>;
}
export function Footer() {
  return <footer className="footer container"><div className="footer-top"><Brand /><div className="footer-links"><Link to="/confidentialite">Confidentialité</Link><Link to="/support">Support</Link><a href="mailto:contact@qawet.com">contact@qawet.com <ArrowUpRight size={12} className="inline" /></a></div></div><div className="footer-bottom"><p>Qawet est un produit indépendant, non affilié à Infomaniak. kSuite, kChat, kMail et Infomaniak sont des marques de leurs propriétaires.</p><span>© 2026 Qawet</span></div></footer>;
}
export function NotifyButton({ children = 'Être prévenu de la sortie' }: { children?: React.ReactNode }) {
  return <Button asChild className="cta"><Link to="/" hash="restez-informe">{children}<ArrowRight /></Link></Button>;
}
