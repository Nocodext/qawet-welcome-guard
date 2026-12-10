import { useState, type ReactNode } from 'react';
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

type ZoomImageProps = {
  /** Titre de la modale, repris dans le libellé du bouton. */
  title: string;
  description: string;
  fullSrc: string;
  fullWidth: number;
  fullHeight: number;
  fullAlt: string;
  /** Remplace l'image seule dans la modale (par exemple une image annotée). */
  renderFull?: () => ReactNode;
  /** Vignette affichée dans la page (une image, éventuellement dans un cadre). */
  children: ReactNode;
  className?: string;
};

/** Vignette cliquable : ouvre l'image en grandeur nature dans une modale, où un clic bascule entre « ajusté » et « taille réelle ». */
export function ZoomImage({ title, description, fullSrc, fullWidth, fullHeight, fullAlt, renderFull, children, className = '' }: ZoomImageProps) {
  const [open, setOpen] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) setActualSize(false); }}>
      <DialogTrigger asChild>
        <button type="button" className={`zoom-trigger ${className}`} aria-label={`Agrandir la capture « ${title} »`}>
          {children}
          <span className="zoom-badge" aria-hidden="true"><Maximize2 size={13} /></span>
        </button>
      </DialogTrigger>
      <DialogContent className="zoom-modal">
        <div className="zoom-modal-head">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </div>
        <div className={`zoom-scroll${actualSize ? ' zoom-scroll--actual' : ''}`}>
          <button type="button" className="zoom-toggle" onClick={() => setActualSize((v) => !v)} aria-label={actualSize ? 'Ajuster à la fenêtre' : 'Afficher en taille réelle'}>
            {renderFull ? renderFull() : <img src={fullSrc} width={fullWidth} height={fullHeight} alt={fullAlt} />}
            <span className="zoom-hint">{actualSize ? <ZoomOut size={13} /> : <ZoomIn size={13} />}{actualSize ? 'Ajuster' : 'Taille réelle'}</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
