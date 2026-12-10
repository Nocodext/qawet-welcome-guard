import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import webm from '@/assets/qawet-kchat-ktodos.webm';
import mp4 from '@/assets/qawet-kchat-ktodos.mp4';
import gridWebm from '@/assets/qawet-tmux-grille.webm';
import gridMp4 from '@/assets/qawet-tmux-grille.mp4';
import popupsWebm from '@/assets/qawet-tmux-popups.webm';
import popupsMp4 from '@/assets/qawet-tmux-popups.mp4';

const ALT = 'Animation « kChat message → kTodos » : un texte est sélectionné dans un message kChat, devient une tâche kTodos, puis on retrouve le message d’origine.';
const GRID_ALT = 'Animation « Grille tmux » : kSuite Mail, puis kChat, Mail, Calendar et kDrive s’affichent en grille 2×2 ; on permute deux vues, on en ferme une, une autre prend la place libre, puis on revient à kSuite.';

type Clip = { webm: string; mp4: string; alt: string; width: number; height: number };
const TASK_CLIP: Clip = { webm, mp4, alt: ALT, width: 800, height: 650 };
const POPUPS_ALT = 'Animation « Popups groupées » : kChat, Mail, Calendar et kDrive s’ouvrent en quatre fenêtres flottantes ; on les déplace ensemble vers la gauche de l’écran, on en permute deux, on ferme kDrive et kChat s’étire sur l’espace libéré, puis on revient à kSuite.';
const POPUPS_CLIP: Clip = { webm: popupsWebm, mp4: popupsMp4, alt: POPUPS_ALT, width: 2048, height: 858 };
const GRID_CLIP: Clip = { webm: gridWebm, mp4: gridMp4, alt: GRID_ALT, width: 1280, height: 848 };

/**
 * Vidéo muette en boucle, sans barre de contrôle, avec un bouton pause discret (WCAG 2.2.2).
 * Elle ne démarre pas si le visiteur a demandé de réduire les animations, et se met en pause hors écran.
 */
function MotionVideo({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      userPaused.current = true;
      video.pause();
      setPaused(true);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) {
        if (!userPaused.current) void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => undefined);
      setPaused(false);
    } else {
      userPaused.current = true;
      video.pause();
      setPaused(true);
    }
  };

  return (
    <div className="motion-video">
      <video ref={ref} onClick={toggle} width={clip.width} height={clip.height} autoPlay muted loop playsInline preload="metadata" aria-label={clip.alt}>
        <source src={clip.webm} type="video/webm" />
        <source src={clip.mp4} type="video/mp4" />
      </video>
      <button type="button" className="motion-toggle" data-paused={paused || undefined} onClick={toggle} aria-label={paused ? 'Lire l’animation' : 'Mettre l’animation en pause'}>
        {paused ? <Play size={26} fill="currentColor" /> : <Pause size={26} fill="currentColor" />}
      </button>
    </div>
  );
}

export function TaskMotion() {
  return (
    <figure className="task-motion">
      <MotionVideo clip={TASK_CLIP} />
      <p className="browser-caption"><span>Aperçu illustratif</span> Animation « kChat message → kTodos »</p>
    </figure>
  );
}

export function TmuxMotion() {
  return (
    <div className="tmux-cards">
      <figure className="tmux-card tmux-card--grid">
        <MotionVideo clip={GRID_CLIP} />
        <figcaption>
          <span className="tmux-card-mode">Mode « Grille intégrée »</span>
          <strong>Tout dans un seul onglet</strong>
          <p>kChat, Mail, Calendar et kDrive s’affichent côte à côte dans un onglet. Glissez une vue sur une autre pour échanger leurs places : si vous en fermez une, les autres prennent la place libérée.</p>
          <span className="tmux-card-tag">Aperçu illustratif</span>
        </figcaption>
      </figure>
      <figure className="tmux-card tmux-card--popups">
        <MotionVideo clip={POPUPS_CLIP} />
        <figcaption>
          <span className="tmux-card-mode">Mode « Popups groupées »</span>
          <strong>Des fenêtres libres sur votre bureau</strong>
          <p>Quatre fenêtres flottantes, que vous déplacez toutes ensemble d’un seul geste, par exemple à côté de votre navigateur. Échangez deux fenêtres en les glissant l’une sur l’autre ; fermez-en une, la voisine s’étire pour occuper tout l’espace.</p>
          <span className="tmux-card-tag">Aperçu illustratif</span>
        </figcaption>
      </figure>
    </div>
  );
}
