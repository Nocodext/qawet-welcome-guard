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
import tuilesWebm from '@/assets/qawet-tuiles.webm';
import tuilesMp4 from '@/assets/qawet-tuiles.mp4';
import detacherWebm from '@/assets/qawet-detacher.webm';
import detacherMp4 from '@/assets/qawet-detacher.mp4';
import grouperWebm from '@/assets/qawet-grouper.webm';
import grouperMp4 from '@/assets/qawet-grouper.mp4';
import taskPoster from '@/assets/qawet-kchat-ktodos-poster.jpg';
import gotoPoster from '@/assets/qawet-ktodos-goto-poster.jpg';
import mosaic from '@/assets/qawet-mosaique.webp';
import gridPoster from '@/assets/qawet-tmux-grille-poster.jpg';
import popupsPoster from '@/assets/qawet-tmux-popups-poster.jpg';
import tuilesPoster from '@/assets/qawet-tuiles-poster.jpg';
import detacherPoster from '@/assets/qawet-detacher-poster.jpg';
import grouperPoster from '@/assets/qawet-grouper-poster.jpg';

const ALT = 'Animation « kChat message → kTodos » : un texte est sélectionné dans un message kChat, devient une tâche kTodos, puis on retrouve le message d’origine.';
const GRID_ALT = 'Animation « Grille tmux » : kSuite Mail, puis kChat, Mail, Calendar et kDrive s’affichent en grille 2×2 ; on permute deux vues, on en ferme une, une autre prend la place libre, puis on revient à kSuite.';

const GOTO_ALT = 'Animation « Retour au message d’origine » : dans kChat, on cherche une tâche dans kTodos, on clique la flèche pour revenir au message d’origine, puis on clique le passage souligné pour rouvrir la tâche, qui clignote.';

type Clip = { webm: string; mp4: string; alt: string; width: number; height: number };
const TASK_CLIP: Clip = { webm, mp4, alt: ALT, width: 800, height: 650 };
const GOTO_CLIP: Clip = { webm: gotoWebm, mp4: gotoMp4, alt: GOTO_ALT, width: 1000, height: 770 };
const POPUPS_ALT = 'Animation « Popups groupées » : kChat, Mail, Calendar et kDrive s’ouvrent en quatre fenêtres flottantes ; on les déplace ensemble vers la gauche de l’écran, on en permute deux, on ferme kDrive et kChat s’étire sur l’espace libéré, puis on revient à kSuite.';
const POPUPS_CLIP: Clip = { webm: popupsWebm, mp4: popupsMp4, alt: POPUPS_ALT, width: 2048, height: 858 };
const GRID_CLIP: Clip = { webm: gridWebm, mp4: gridMp4, alt: GRID_ALT, width: 1280, height: 848 };

const TUILES_ALT = 'Animation « Conversations en tuiles » : on clique trois messages directs, qui s’ouvrent en tuiles par-dessus la page ; on réduit puis on déplie une tuile, on passe le thème en sombre depuis les réglages Qawet, puis on le remet en clair, on fait glisser des tuiles à l’horizontale, puis on les ferme.';
const TUILES_CLIP: Clip = { webm: tuilesWebm, mp4: tuilesMp4, alt: TUILES_ALT, width: 1000, height: 770 };

const DETACHER_ALT = 'Animation « Détacher une tuile » : on tire une tuile de conversation vers le haut puis vers la bande bleue au bord droit de l’écran ; elle devient une fenêtre à part, et le navigateur se décale pour lui laisser la place.';
const DETACHER_CLIP: Clip = { webm: detacherWebm, mp4: detacherMp4, alt: DETACHER_ALT, width: 2112, height: 1320 };
const GROUPER_ALT = 'Animation « Fenêtres détachées en groupe » : quatre tuiles sont détachées l’une après l’autre et se rangent en grille 2×2 à droite du navigateur ; on déplace tout le groupe d’un geste vers la gauche, on écarte deux fenêtres, le bouton « Ranger » les ramène à leur place dans le groupe, puis on dépose le groupe sur la zone « Réintégrer » : les tuiles reviennent dans la page, dans leur ordre d’origine.';
const GROUPER_CLIP: Clip = { webm: grouperWebm, mp4: grouperMp4, alt: GROUPER_ALT, width: 2048, height: 858 };

const GRID_MODE = 'Mode « Grille intégrée »';
const GRID_TITLE = 'Tout dans un seul onglet';
const GRID_TEXT = 'kChat, Mail, Calendar et kDrive s’affichent côte à côte dans un onglet. Glissez une vue sur une autre pour échanger leurs places : si vous en fermez une, les autres prennent la place libérée.';

type VideoCardProps = { clip: Clip; poster: string; mode: string; title: string; text: string; className: string; preview?: boolean };

type PosterProps = { clip: Clip; poster: string; mode: string; title: string; text: string; alt?: string; posterWidth?: number; posterHeight?: number; preview?: boolean };

/**
 * Image cliquable avec lecteur : au survol (souris ou clavier) l'aperçu muet joue en boucle sur l'image, il ne se charge qu'à ce moment-là ;
 * un clic ouvre la vidéo en grand dans une modale avec le lecteur natif. Sans survol (écran tactile) : image seule, puis modale.
 */
function VideoPoster({ clip, poster, mode, title, text, alt, posterWidth, posterHeight, preview: withPreview = true }: PosterProps) {
  const preview = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false); // sources posées au premier survol seulement
  const [live, setLive] = useState(false);

  const start = () => {
    if (!withPreview) return; // image sans aperçu au survol : seul le bouton lecture réagit
    // Aperçu déclenché par le visiteur lui-même (survol) et interrompu dès que la souris sort : il reste permis même avec « réduire les animations »
    // (rien ne démarre seul au défilement). La modale garde de toute façon les contrôles natifs.
    setArmed(true);
    setLive(true);
  };
  const stop = () => setLive(false);

  useEffect(() => {
    const video = preview.current;
    if (!video) return;
    if (live) void video.play().catch(() => undefined);
    else { video.pause(); video.currentTime = 0; }
  }, [live, armed]);

  return (
    <Dialog onOpenChange={(open) => { if (open) stop(); }}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="tmux-poster"
          data-live={live ? '' : undefined}
          aria-label={`Lire la vidéo : ${title}`}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') start(); }}
          onPointerLeave={stop}
          onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) start(); }}
          onBlur={stop}
        >
          <img src={poster} width={posterWidth ?? clip.width} height={posterHeight ?? clip.height} loading="lazy" decoding="async" alt={alt ?? clip.alt} />
          {armed && (
            <video ref={preview} className="tmux-preview" width={clip.width} height={clip.height} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1}>
              <source src={clip.webm} type="video/webm" />
              <source src={clip.mp4} type="video/mp4" />
            </video>
          )}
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
  );
}

/** Carte à image fixe : rien ne bouge au défilement ; l'image ouvre le lecteur (voir VideoPoster), la légende la décrit. */
function VideoCard({ clip, poster, mode, title, text, className, preview }: VideoCardProps) {
  return (
    <figure className={`tmux-card ${className}`}>
      <VideoPoster clip={clip} poster={poster} mode={mode} title={title} text={text} {...(preview === undefined ? {} : { preview })} />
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
      <VideoCard
        className="task-card"
        clip={TASK_CLIP}
        poster={taskPoster}
        mode="De kChat vers kTodos"
        title="Du message à la tâche"
        text="Sélectionnez un passage dans un message kChat : il devient une tâche kTodos en un clic, et reste souligné tant que la tâche est en cours."
      />
      <VideoCard
        className="task-card"
        clip={GOTO_CLIP}
        poster={gotoPoster}
        mode="De kTodos vers kChat"
        title="De la tâche au message"
        text="Cherchez une tâche, cliquez la flèche : vous revenez au message d’origine, depuis n’importe quel canal. Un clic sur le passage souligné rouvre la tâche."
      />
    </div>
  );
}

export function TmuxMotion() {
  return (
    <div className="tmux-cards">
      <VideoCard
        className="tmux-card--grid"
        clip={GRID_CLIP}
        poster={gridPoster}
        mode={GRID_MODE}
        title={GRID_TITLE}
        text={GRID_TEXT}
      />
      <VideoCard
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

export function TuilesMotion() {
  return (
    <div className="tuiles-video">
      <VideoCard
        className="task-card"
        clip={TUILES_CLIP}
        poster={tuilesPoster}
        mode="Conversations en tuiles"
        title="Ouvrir, ranger, déplacer, fermer"
        text="Un clic sur un message direct l’ouvre en tuile. Réduisez-la en barre, déplacez-la où vous voulez sur la largeur de la page, changez le thème ou le comportement depuis le bouton Qawet, puis fermez-la d’un clic."
      />
    </div>
  );
}

/** Suite de la section « Conversations en tuiles » : sortir les tuiles de la page, seules puis en groupe. */
export function TuilesDetachMotion() {
  return (
    <div className="tmux-cards tuiles-detach">
      <VideoCard
        className="tmux-card--grid"
        clip={DETACHER_CLIP}
        poster={detacherPoster}
        preview={false}
        mode="Tuile détachée"
        title="Une conversation dans sa propre fenêtre"
        text="Tirez une tuile vers le haut, jusqu’à la bande bleue au bord de l’écran : elle devient une fenêtre à part. Le navigateur se décale pour lui laisser la place, sans jamais passer dessous."
      />
      <VideoCard
        className="tmux-card--popups"
        clip={GROUPER_CLIP}
        poster={grouperPoster}
        preview={false}
        mode="Fenêtres détachées en groupe"
        title="Détacher, déplacer, ranger, réintégrer"
        text="Les fenêtres se rangent en grille à droite du navigateur. Déplacez-les toutes d’un seul geste, écartez-en quelques-unes, puis « Ranger » les remet en place. Déposez le groupe sur la zone « Réintégrer » : les tuiles reviennent dans la page, dans leur ordre d’origine."
      />
    </div>
  );
}

type ShowItem = { id: string; clip: Clip; poster: string; label: string; mode: string; title: string; text: string };
const TUILES_ITEMS: ShowItem[] = [
  { id: 'tuiles', clip: TUILES_CLIP, poster: tuilesPoster, label: 'Ouvrir et ranger', mode: 'Conversations en tuiles', title: 'Ouvrir, ranger, déplacer, fermer',
    text: 'Un clic sur un message direct l’ouvre en tuile. Réduisez-la en barre, déplacez-la où vous voulez sur la largeur de la page, changez le thème ou le comportement depuis le bouton Qawet, puis fermez-la d’un clic.' },
  { id: 'detacher', clip: DETACHER_CLIP, poster: detacherPoster, label: 'Détacher', mode: 'Tuile détachée', title: 'Une conversation dans sa propre fenêtre',
    text: 'Tirez une tuile vers le haut, jusqu’à la bande bleue au bord de l’écran : elle devient une fenêtre à part. Le navigateur se décale pour lui laisser la place, sans jamais passer dessous.' },
  { id: 'grouper', clip: GROUPER_CLIP, poster: grouperPoster, label: 'Grouper', mode: 'Fenêtres détachées en groupe', title: 'Détacher, déplacer, ranger, réintégrer',
    text: 'Les fenêtres se rangent en grille à droite du navigateur. Déplacez-les toutes d’un seul geste, écartez-en quelques-unes, puis « Ranger » les remet en place. Déposez le groupe sur la zone « Réintégrer » : les tuiles reviennent dans la page, dans leur ordre d’origine.' },
];

/**
 * Variante « onglets » de la section « Conversations en tuiles » : une liste à gauche (une entrée par démo, l'active est mise en avant) et la vidéo
 * choisie en grand à droite, avec sa légende dessous et des points. Une seule vidéo à la fois : chaque démo garde son format, la légende reste lisible.
 */
export function TuilesShowcase() {
  const [active, setActive] = useState(0);
  const item = TUILES_ITEMS[active] ?? TUILES_ITEMS[0]!;
  return (
    <div className="showcase">
      <div className="showcase-nav" role="tablist" aria-label="Démos des conversations en tuiles" aria-orientation="vertical">
        {TUILES_ITEMS.map((it, i) => (
          <button key={it.id} type="button" role="tab" id={`showcase-tab-${it.id}`} aria-selected={i === active} aria-controls="showcase-panel" tabIndex={i === active ? 0 : -1}
            className="showcase-tab" onClick={() => setActive(i)}>
            <span className="showcase-tab-label">{it.label}</span>
            <span className="showcase-tab-mode">{it.mode}</span>
          </button>
        ))}
      </div>
      <figure className="showcase-stage" id="showcase-panel" role="tabpanel" aria-labelledby={`showcase-tab-${item.id}`}>
        <VideoPoster key={item.id} clip={item.clip} poster={item.poster} mode={item.mode} title={item.title} text={item.text} preview={false} />
        <figcaption>
          <strong>{item.title}</strong>
          <p>{item.text}</p>
          <span className="tmux-card-tag">Aperçu illustratif</span>
        </figcaption>
        <div className="showcase-dots" aria-hidden="true">
          {TUILES_ITEMS.map((it, i) => <button key={it.id} type="button" tabIndex={-1} data-on={i === active ? '' : undefined} onClick={() => setActive(i)} />)}
        </div>
      </figure>
    </div>
  );
}

/** Image de la section « Mosaïque » : la capture est l'image cliquable, qui lance la même vidéo que la carte « Grille intégrée ». */
export function MosaicPlayer() {
  return (
    <VideoPoster
      clip={GRID_CLIP}
      poster={mosaic}
      posterWidth={1800}
      posterHeight={1326}
      preview={false}
      alt="Capture « Mosaïque kSuite » : kChat, Mail, Calendar et kDrive affichés en quatre tuiles dans un seul onglet du navigateur."
      mode={GRID_MODE}
      title={GRID_TITLE}
      text={GRID_TEXT}
    />
  );
}
