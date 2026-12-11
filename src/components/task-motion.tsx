import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import webm from '@/assets/qawet-kchat-ktodos.webm';
import mp4 from '@/assets/qawet-kchat-ktodos.mp4';
import gotoWebm from '@/assets/qawet-ktodos-goto.webm';
import gotoMp4 from '@/assets/qawet-ktodos-goto.mp4';
import gridWebm from '@/assets/qawet-tmux-grille.webm';
import gridMp4 from '@/assets/qawet-tmux-grille.mp4';
import popupsWebm from '@/assets/qawet-tmux-popups.webm';
import popupsMp4 from '@/assets/qawet-tmux-popups.mp4';
import gridPoster from '@/assets/qawet-tmux-grille-poster.jpg';
import popupsPoster from '@/assets/qawet-tmux-popups-poster.jpg';

const ALT = 'Animation « kChat message → kTodos » : un texte est sélectionné dans un message kChat, devient une tâche kTodos, puis on retrouve le message d’origine.';
const GRID_ALT = 'Animation « Grille tmux » : kSuite Mail, puis kChat, Mail, Calendar et kDrive s’affichent en grille 2×2 ; on permute deux vues, on en ferme une, une autre prend la place libre, puis on revient à kSuite.';

const GOTO_ALT = 'Animation « Retour au message d’origine » : dans kChat, on cherche une tâche dans kTodos, on clique la flèche pour revenir au message d’origine, puis on clique le passage souligné pour rouvrir la tâche, qui clignote.';

type Clip = { webm: string; mp4: string; alt: string; width: number; height: number };
const TASK_CLIP: Clip = { webm, mp4, alt: ALT, width: 800, height: 650 };
const GOTO_CLIP: Clip = { webm: gotoWebm, mp4: gotoMp4, alt: GOTO_ALT, width: 1000, height: 770 };
const POPUPS_ALT = 'Animation « Popups groupées » : kChat, Mail, Calendar et kDrive s’ouvrent en quatre fenêtres flottantes ; on les déplace ensemble vers la gauche de l’écran, on en permute deux, on ferme kDrive et kChat s’étire sur l’espace libéré, puis on revient à kSuite.';
const POPUPS_CLIP: Clip = { webm: popupsWebm, mp4: popupsMp4, alt: POPUPS_ALT, width: 2048, height: 858 };
const GRID_CLIP: Clip = { webm: gridWebm, mp4: gridMp4, alt: GRID_ALT, width: 1280, height: 848 };

/**
 * Vidéo muette en boucle avec les contrôles natifs du navigateur (pause, plein écran…, WCAG 2.2.2).
 * Elle ne démarre pas si le visiteur a demandé de réduire les animations, et se met en pause hors écran.
 */
function MotionVideo({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const autoPaused = useRef(false); // pause posée par nous (hors écran), à ne pas confondre avec celle du visiteur

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      userPaused.current = true;
      video.pause();
    }
    const onPause = () => { if (!video.ended && !autoPaused.current) userPaused.current = true; };
    const onPlay = () => { userPaused.current = false; };
    video.addEventListener('pause', onPause);
    video.addEventListener('play', onPlay);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) {
        if (!userPaused.current) void video.play().catch(() => undefined);
      } else {
        autoPaused.current = true;
        video.pause();
        window.setTimeout(() => { autoPaused.current = false; }, 50);
      }
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => { observer.disconnect(); video.removeEventListener('pause', onPause); video.removeEventListener('play', onPlay); };
  }, []);

  return (
    <div className="motion-video">
      <video ref={ref} width={clip.width} height={clip.height} autoPlay muted loop playsInline controls preload="metadata" aria-label={clip.alt}>
        <source src={clip.webm} type="video/webm" />
        <source src={clip.mp4} type="video/mp4" />
      </video>
    </div>
  );
}

type TmuxCardProps = { clip: Clip; poster: string; mode: string; title: string; text: string; className: string };

/** Carte à image fixe : le bouton lecture ouvre la vidéo en grand dans une modale (lecteur natif), chargée seulement à ce moment. */
function TmuxCard({ clip, poster, mode, title, text, className }: TmuxCardProps) {
  return (
    <figure className={`tmux-card ${className}`}>
      <Dialog>
        <DialogTrigger asChild>
          <button type="button" className="tmux-poster" aria-label={`Lire la vidéo : ${title}`}>
            <img src={poster} width={clip.width} height={clip.height} loading="lazy" decoding="async" alt={clip.alt} />
            <span className="tmux-play" aria-hidden="true"><Play size={28} fill="currentColor" /></span>
          </button>
        </DialogTrigger>
        <DialogContent className="video-modal">
          <DialogTitle>{mode} : {title}</DialogTitle>
          <DialogDescription>{text}</DialogDescription>
          <video className="video-modal-player" width={clip.width} height={clip.height} controls autoPlay playsInline preload="auto" poster={poster} aria-label={clip.alt}>
            <source src={clip.webm} type="video/webm" />
            <source src={clip.mp4} type="video/mp4" />
          </video>
        </DialogContent>
      </Dialog>
      <figcaption>
        <span className="tmux-card-mode">{mode}</span>
        <strong>{title}</strong>
        <p>{text}</p>
        <span className="tmux-card-tag">Aperçu illustratif</span>
      </figcaption>
    </figure>
  );
}

export function TaskMotion() {
  return (
    <div className="task-pair">
      <figure className="task-motion">
        <MotionVideo clip={TASK_CLIP} />
        <figcaption className="task-caption">
          <strong>Du message à la tâche</strong>
          <span>Sélectionnez un passage dans kChat : il devient une tâche kTodos en un clic.</span>
        </figcaption>
        <p className="browser-caption"><span>Aperçu illustratif</span> Animation « kChat message → kTodos »</p>
      </figure>
      <figure className="task-motion">
        <MotionVideo clip={GOTO_CLIP} />
        <figcaption className="task-caption">
          <strong>De la tâche au message</strong>
          <span>Cherchez une tâche, cliquez la flèche : vous êtes au message d’origine, d’où un clic rouvre la tâche.</span>
        </figcaption>
        <p className="browser-caption"><span>Aperçu illustratif</span> Animation « Retour au message d’origine »</p>
      </figure>
    </div>
  );
}

export function TmuxMotion() {
  return (
    <div className="tmux-cards">
      <TmuxCard
        className="tmux-card--grid"
        clip={GRID_CLIP}
        poster={gridPoster}
        mode="Mode « Grille intégrée »"
        title="Tout dans un seul onglet"
        text="kChat, Mail, Calendar et kDrive s’affichent côte à côte dans un onglet. Glissez une vue sur une autre pour échanger leurs places : si vous en fermez une, les autres prennent la place libérée."
      />
      <TmuxCard
        className="tmux-card--popups"
        clip={POPUPS_CLIP}
        poster={popupsPoster}
        mode="Mode « Popups groupées »"
        title="Des fenêtres libres sur votre bureau"
        text="Quatre fenêtres flottantes, que vous déplacez toutes ensemble d’un seul geste, par exemple à côté de votre navigateur. Échangez deux fenêtres en les glissant l’une sur l’autre ; fermez-en une, la voisine s’étire pour occuper tout l’espace."
      />
    </div>
  );
}
