import { Maximize2, PanelsTopLeft } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import card from '@/assets/qawet-conversations-tuiles-card.webp.asset.json';
import full from '@/assets/qawet-conversations-tuiles-full.webp.asset.json';

const NAME = 'Conversations en tuiles';

export function TuilesCard() {
  return (
    <Dialog>
      <article className="feature-card feature-card--tuiles">
        <div className="feature-body">
          <div className="feature-icon"><PanelsTopLeft size={20} /></div>
          <h3>{NAME}</h3>
          <p>Un message direct dans une petite fenêtre flottante, par-dessus le canal que vous suivez. Répondez à un collègue sans perdre le fil de la conversation.</p>
        </div>
        <DialogTrigger asChild>
          <button type="button" className="tuiles-figure" aria-label={`Agrandir la capture « ${NAME} »`}>
            <img src={card.url} width="1072" height="535" alt={`Capture « ${NAME} » : deux fenêtres de messages directs flottantes au-dessus du canal que vous suivez.`} loading="lazy" />
            <span className="tuiles-caption">Aperçu illustratif — {NAME} <Maximize2 size={11} /></span>
          </button>
        </DialogTrigger>
      </article>
      <DialogContent className="tuiles-modal">
        <div className="tuiles-modal-head">
          <DialogTitle>{NAME}</DialogTitle>
          <DialogDescription>Capture complète : le canal suivi, avec deux messages directs ouverts en petites fenêtres.</DialogDescription>
        </div>
        <img src={full.url} width="1067" height="1177" alt={`Capture complète « ${NAME} » : le canal de discussion avec deux fenêtres de messages directs flottantes.`} />
      </DialogContent>
    </Dialog>
  );
}
