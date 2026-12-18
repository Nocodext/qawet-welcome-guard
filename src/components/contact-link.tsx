import { useEffect, useRef, useState } from 'react';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy } from 'lucide-react';

// L'adresse n'est jamais écrite en clair dans le code de la page ni dans un `href` rendu côté serveur : les robots qui ne lisent que
// le HTML n'y trouvent rien. Elle est reconstituée dans le navigateur, dès qu'un humain approche le lien (survol, focus clavier,
// toucher) : le `href` devient alors un vrai `mailto:` (barre d'état, clic droit, copie du lien). Pour le texte de l'adresse, elle
// apparaît dès l'affichage. Sans JavaScript, le lien mène à la page Support.
//
// Le navigateur ne dit pas si un `mailto:` a abouti (aucune messagerie associée : rien ne se passe). On s'en approche : si la page ne
// perd pas le focus dans la seconde et demie qui suit le clic, aucune application ne s'est ouverte, et une info-bulle donne l'adresse à copier.
const PARTS = [[99, 111, 110, 116, 97, 99, 116], [113, 97, 119, 101, 116], [99, 111, 109]];
const WATCH_MS = 1500;
const IDLE_CLOSE_MS = 9000;
const COPIED_CLOSE_MS = 1700;
const FADE_MS = 220;

function decode(): string {
  const [local, domain, tld] = PARTS.map((p) => String.fromCharCode(...p));
  return `${local}@${domain}.${tld}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* indisponible */ }
    area.remove();
    return ok;
  }
}

/** Info-bulle sous le lien : l'adresse et un bouton de copie. « Copié ! » remplace l'adresse, puis l'info-bulle se referme seule. */
function CopyTip({ anchor, edge, onClosed }: { anchor: DOMRect; edge: number | null; onClosed: () => void }) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const address = decode();
  const timer = useRef<number | undefined>(undefined);

  const close = () => {
    setVisible(false);
    window.setTimeout(onClosed, FADE_MS);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    timer.current = window.setTimeout(close, IDLE_CLOSE_MS);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('.copytip')) close(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('scroll', close, { passive: true });
    window.addEventListener('resize', close);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer.current);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', close);
      window.removeEventListener('resize', close);
    };
  }, []);

  const copy = async () => {
    if (!(await copyText(address))) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(close, COPIED_CLOSE_MS);
  };

  const width = 208;
  const height = 36;
  const left = Math.max(8, Math.min(window.innerWidth - width - 8, anchor.left + anchor.width / 2 - width / 2));
  // Dans la barre du haut, l'info-bulle est posée à cheval sur son bord bas, comme une étiquette accrochée ; ailleurs, juste sous le lien.
  const top = edge !== null ? edge - height / 2 : anchor.bottom + 8;
  return (
    <div className="copytip" role="dialog" aria-label="Adresse de contact" data-visible={visible} style={{ top, left, width, height }}>
      <span className="copytip-text" aria-live="polite">{copied ? 'Copié !' : address}</span>
      <button type="button" className="copytip-btn" onClick={copy} aria-label="Copier l’adresse dans le presse-papiers">
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> & {
  /** Objet du message. */
  subject?: string;
  /** Texte du lien (défaut : « Contact »). */
  label?: ReactNode;
  /** Affiche l'adresse elle-même comme texte du lien, une fois la page chargée ; `label` sert de texte avant ce moment (et sans JavaScript). */
  showAddress?: boolean;
  /** Contenu ajouté après le texte (icône, par exemple). */
  children?: ReactNode;
};

export function ContactLink({ subject, label = 'Contact', showAddress = false, children, onClick, ...props }: Props) {
  const [address, setAddress] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const [tip, setTip] = useState<{ rect: DOMRect; edge: number | null } | null>(null);
  const stopWatch = useRef<(() => void) | null>(null);
  useEffect(() => { if (showAddress) setAddress(decode()); }, [showAddress]);
  useEffect(() => () => stopWatch.current?.(), []);
  const mailto = () => `mailto:${decode()}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  const arm = () => setArmed(true);

  // Attend un signe qu'une application s'est ouverte (la page perd le focus ou passe en arrière-plan) ; à défaut, montre l'info-bulle.
  const watch = (rect: DOMRect, edge: number | null) => {
    stopWatch.current?.();
    let opened = false;
    const signal = () => { opened = true; };
    const onHidden = () => { if (document.visibilityState === 'hidden') signal(); };
    window.addEventListener('blur', signal);
    window.addEventListener('pagehide', signal);
    document.addEventListener('visibilitychange', onHidden);
    const end = () => {
      window.removeEventListener('blur', signal);
      window.removeEventListener('pagehide', signal);
      document.removeEventListener('visibilitychange', onHidden);
      window.clearTimeout(timer);
      stopWatch.current = null;
    };
    const timer = window.setTimeout(() => { end(); if (!opened) setTip({ rect, edge }); }, WATCH_MS);
    stopWatch.current = end;
  };

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const bar = event.currentTarget.closest('.site-nav');
    window.location.href = mailto();
    watch(rect, bar ? bar.getBoundingClientRect().bottom : null);
  };
  const tipNode = tip && typeof document !== 'undefined' ? createPortal(<CopyTip anchor={tip.rect} edge={tip.edge} onClosed={() => setTip(null)} />, document.body) : null;
  if (showAddress && address) return <a {...props} href={mailto()} rel="nofollow">{address}{children}</a>;
  return <><a {...props} href={armed ? mailto() : '/support'} onClick={open} onMouseEnter={arm} onFocus={arm} onTouchStart={arm} rel="nofollow">{label}{children}</a>{tipNode}</>;
}
