import { useEffect, useState } from 'react';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';

// L'adresse n'est jamais écrite en clair dans le code de la page ni dans un `href` rendu côté serveur : les robots qui ne lisent que
// le HTML n'y trouvent rien. Elle est reconstituée dans le navigateur (au clic, ou à l'affichage pour le texte). Sans JavaScript,
// le lien mène à la page Support.
const PARTS = [[99, 111, 110, 116, 97, 99, 116], [113, 97, 119, 101, 116], [99, 111, 109]];

function decode(): string {
  const [local, domain, tld] = PARTS.map((p) => String.fromCharCode(...p));
  return `${local}@${domain}.${tld}`;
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
  useEffect(() => { if (showAddress) setAddress(decode()); }, [showAddress]);
  const mailto = () => `mailto:${decode()}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    window.location.href = mailto();
  };
  if (showAddress && address) return <a {...props} href={mailto()} rel="nofollow">{address}{children}</a>;
  return <a {...props} href="/support" onClick={open} rel="nofollow">{label}{children}</a>;
}
