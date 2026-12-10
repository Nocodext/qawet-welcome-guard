import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import webm from '@/assets/qawet-kchat-ktodos.webm';
import mp4 from '@/assets/qawet-kchat-ktodos.mp4';

const ALT = 'Animation « kChat message → kTodos » : un texte est sélectionné dans un message kChat, devient une tâche kTodos, puis on retrouve le message d’origine.';

/**
 * Vidéo muette en boucle, sans barre de contrôle, avec un bouton pause discret (WCAG 2.2.2).
 * Elle ne démarre pas si le visiteur a demandé de réduire les animations, et se met en pause hors écran.
 */
function MotionVideo() {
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
      <video ref={ref} width="800" height="650" autoPlay muted loop playsInline preload="metadata" aria-label={ALT}>
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      <button type="button" className="motion-pause" onClick={toggle} aria-label={paused ? 'Lire l’animation' : 'Mettre l’animation en pause'}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  );
}

export function TaskMotion() {
  return (
    <figure className="task-motion">
      <MotionVideo />
      <p className="browser-caption"><span>Aperçu illustratif</span> Animation « kChat message → kTodos »</p>
    </figure>
  );
}
