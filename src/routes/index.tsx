import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  Check,
  CloudOff,
  GripVertical,
  LayoutGrid,
  ListChecks,
  ListTodo,
  LockKeyhole,
  MessageSquare,
  MousePointer2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ZoomImage } from "@/components/zoom-image";
import { KMark } from "@/components/k-mark";
import { Button } from "@/components/ui/button";
import { Header, Footer, NotifyButton } from "@/components/qawet-shell";
import { MosaicPlayer, TaskMotion, TmuxMotion, TuilesGrid, TuilesRows } from "@/components/task-motion";
import { WaitlistForm } from "@/components/waitlist-form";
import { InstallButton } from "@/components/install-button";
import tuilesCard from "@/assets/qawet-conversations-tuiles-card.webp";
import tuilesFull from "@/assets/qawet-conversations-tuiles-full.webp";

const description =
  "Qawet, c’est kSuite avec des superpouvoirs : kChat message → kTodos, conversations en tuiles et organisation sur mesure. Disponible sur le Chrome Web Store.";
const title = "Qawet — kSuite avec des superpouvoirs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main id="contenu">
        <section className="hero" id="accueil">
          <div className="container hero-inner">
            <h1>
              Qawet, c’est <KMark />Suite
              <br />
              avec <span className="gradient-text">des superpouvoirs.</span>
            </h1>
            <p className="hero-description">L’extension Chrome qui complète kSuite :</p>
            <ul className="hero-list">
              <li>
                <Check aria-hidden="true" /> kChat message → kTodos
              </li>
              <li>
                <Check aria-hidden="true" /> Conversations en tuiles
              </li>
              <li>
                <Check aria-hidden="true" /> Organisation sur mesure
              </li>
              <li>
                <Check aria-hidden="true" /> Vos apps kSuite en mosaïque
              </li>
            </ul>
            <div className="hero-actions">
              <div className="install-wrap">
                <InstallButton />
              </div>
              <NotifyButton />
            </div>
            <div className="hero-notes">
              <span>
                <ShieldCheck /> Aucun suivi
              </span>
              <span>
                <LockKeyhole /> Vos données restent chez vous
              </span>
              <span>
                <Check /> Simplement dans kSuite
              </span>
            </div>
          </div>
        </section>

        <div className="trust-strip" id="atouts">
          <div className="container trust-inner">
            <div className="trust-row">
              <span>
                <ListTodo /> kChat message → kTodos
              </span>
              <span>
                <MessageSquare /> Conversations en tuiles
              </span>
              <span>
                <LayoutGrid /> Toute la kSuite en une seule vue
              </span>
            </div>
            <div className="trust-row">
              <span>
                <ListChecks /> kTodos partout
              </span>
              <span>
                <MousePointer2 /> Organisation sur mesure
              </span>
            </div>
          </div>
        </div>

        <section className="section mosaic-section" id="mosaique">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Power Feature 01 · Mosaïque kSuite</span>
              <h2>
                Toutes vos apps kSuite,
                <br />
                <span className="gradient-text">dans un seul onglet.</span>
              </h2>
              <p>
                kChat, Mail, Calendar et kDrive côte à côte, dans une même fenêtre. Plus besoin de
                jongler entre les onglets.
              </p>
            </div>
            <div className="capture-wrap">
              <MosaicPlayer />
              <p className="browser-caption">
                <span>Aperçu illustratif</span> Vidéo « Mosaïque kSuite »
              </p>
            </div>
          </div>
        </section>

        <section className="section tuiles-section" id="tuiles">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Power Feature 02 · Conversations en tuiles</span>
              <h2>
                Répondez sans quitter
                <br />
                <span className="gradient-text">la conversation en cours.</span>
              </h2>
              <p>
                Un message direct s’ouvre dans une petite fenêtre flottante, par-dessus le canal que
                vous suivez. Répondez à un collègue sans perdre le fil.
              </p>
            </div>
            <TuilesGrid
              lead={
                <figure className="tmux-card tuiles-cell tuiles-lead">
                  <ZoomImage
                    className="tuiles-figure"
                    title="Conversations en tuiles"
                    description="Capture complète : le canal suivi, avec deux messages directs ouverts en petites fenêtres."
                    fullSrc={tuilesFull}
                    fullWidth={1067}
                    fullHeight={1177}
                    fullAlt="Capture complète « Conversations en tuiles » : le canal de discussion avec deux fenêtres de messages directs flottantes."
                  >
                    <img
                      src={tuilesCard}
                      width="1072"
                      height="535"
                      loading="lazy"
                      alt="Capture « Conversations en tuiles » : deux fenêtres de messages directs flottantes au-dessus du canal que vous suivez."
                    />
                  </ZoomImage>
                  <figcaption>
                    <span className="tmux-card-mode">Conversations en tuiles</span>
                    <strong>Deux conversations par-dessus le canal</strong>
                    <p>Un message direct s’ouvre en tuile, au-dessus de ce que vous lisez. Répondez, puis reprenez le fil du canal.</p>
                    <span className="tmux-card-tag">Aperçu illustratif</span>
                  </figcaption>
                </figure>
              }
            />
          </div>
        </section>

        {/* Comparaison de dispositions : mêmes démos que la section au-dessus, en lignes alternées (image à gauche puis à droite). À retirer après choix. */}
        <section className="section tuiles-section" id="tuiles-bis">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Power Feature 02 bis · Conversations en tuiles</span>
              <h2>
                Répondez sans quitter
                <br />
                <span className="gradient-text">la conversation en cours.</span>
              </h2>
              <p>
                Même contenu que la section au-dessus, en quatre lignes : une par visuel, l’image à gauche puis à droite.
              </p>
            </div>
            <TuilesRows
              lead={{
                mode: "Conversations en tuiles",
                title: "Deux conversations par-dessus le canal",
                text: "Un message direct s’ouvre en tuile, au-dessus de ce que vous lisez. Répondez, puis reprenez le fil du canal.",
                media: (
                  <ZoomImage
                    className="tuiles-figure"
                    title="Conversations en tuiles"
                    description="Capture complète : le canal suivi, avec deux messages directs ouverts en petites fenêtres."
                    fullSrc={tuilesFull}
                    fullWidth={1067}
                    fullHeight={1177}
                    fullAlt="Capture complète « Conversations en tuiles » : le canal de discussion avec deux fenêtres de messages directs flottantes."
                  >
                    <img
                      src={tuilesCard}
                      width="1072"
                      height="535"
                      loading="lazy"
                      alt="Capture « Conversations en tuiles » : deux fenêtres de messages directs flottantes au-dessus du canal que vous suivez."
                    />
                  </ZoomImage>
                ),
              }}
            />
          </div>
        </section>

        <section className="section task-feature" id="taches">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Power Feature 03 · Tâches dans kChat</span>
              <h2>
                kChat n’a pas de liste de tâches.
                <br />
                <span className="gradient-text">Qawet l’ajoute.</span>
              </h2>
              <p>
                Du message à la tâche, et de la tâche au message. Les échanges avancent, sans perdre
                les choses à faire.
              </p>
            </div>
            <div className="task-compare">
              <TaskMotion />
            </div>
            <div className="steps">
              <div>
                <span className="step-number">1</span>
                <h3>
                  Sélectionnez un texte
                  <br />
                  dans un message kChat
                </h3>
                <p>Une demande, une idée, quelque chose à faire.</p>
              </div>
              <div>
                <span className="step-number">2</span>
                <h3>
                  Il devient une tâche,
                  <br />
                  en un clic
                </h3>
                <p>Pas de copier-coller. Le contexte est conservé.</p>
              </div>
              <div>
                <span className="step-number">3</span>
                <h3>Retrouvez le message d’origine</h3>
                <p>Le passage reste souligné tant que la tâche est en cours.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section task-feature tmux-feature" id="tmux">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Power Feature 04 · Grille tmux</span>
              <h2>
                Toute votre kSuite
                <br />
                <span className="gradient-text">dans un seul onglet.</span>
              </h2>
              <p>
                kChat, Mail, Calendar et kDrive côte à côte. Réorganisez les vues par
                glisser-déposer, fermez celles dont vous n’avez pas besoin : les autres prennent la
                place.
              </p>
            </div>
            <TmuxMotion />
            <div className="steps">
              <div>
                <span className="step-number">1</span>
                <h3>
                  Activez tmux
                  <br />
                  en un clic
                </h3>
                <p>Les quatre apps s’ouvrent en grille, dans un seul onglet.</p>
              </div>
              <div>
                <span className="step-number">2</span>
                <h3>
                  Glissez une vue
                  <br />
                  sur une autre
                </h3>
                <p>Les deux vues échangent leur place. La disposition est mémorisée.</p>
              </div>
              <div>
                <span className="step-number">3</span>
                <h3>
                  Fermez, ou revenez
                  <br />à kSuite
                </h3>
                <p>
                  Les vues restantes occupent l’espace libéré. Un clic suffit pour quitter le mode
                  tmux.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section features" id="fonctions">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Les autres Power Features</span>
              <h2>
                Des ajouts <span className="gradient-text">qui font la différence.</span>
              </h2>
              <p>
                Qawet complète vos habitudes dans kSuite. Il ne vous demande pas de les changer.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <div className="feature-icon">
                  <ListTodo size={20} />
                </div>
                <h3>kTodos partout dans kSuite</h3>
                <p>
                  Le panneau Tâches n’existe que dans Mail et Calendar. Qawet l’ajoute dans la barre
                  latérale de kSuite et en haut de kChat. Mêmes tâches, mêmes agendas.
                </p>
                <div className="feature-visual">
                  <div className="mini-task">
                    <ListTodo />
                    Mes tâches
                  </div>
                  <ArrowRight size={18} className="text-muted-foreground" />
                  <div className="mini-task">
                    <Check />
                    Dans kSuite
                  </div>
                </div>
              </article>
              <article className="feature-card">
                <div className="feature-icon">
                  <MessageSquare size={20} />
                </div>
                <h3>Le contexte, toujours à portée</h3>
                <p>
                  Chaque tâche garde le lien vers son message d’origine. Les passages liés à une
                  tâche en cours restent discrètement soulignés dans kChat.
                </p>
                <div className="feature-visual">
                  <div className="mini-stack">
                    <div className="mini-task">
                      <span className="selected-text">Préparer la maquette pour vendredi</span>
                    </div>
                    <div className="mini-task">
                      <ArrowUpRight />
                      Retrouver le message d’origine
                    </div>
                  </div>
                </div>
              </article>
              <article className="feature-card">
                <div className="feature-icon">
                  <GripVertical size={20} />
                </div>
                <h3>Tâches et dossiers Mail réordonnables</h3>
                <p>
                  Glissez vos tâches et dossiers à la bonne place. Un séparateur bleu indique où la
                  ligne se posera. Le même ordre dans kTodos, Mail et Calendar.
                </p>
                <div className="feature-visual">
                  <div className="mini-stack">
                    <div className="mini-task">
                      <GripVertical />
                      Projet web
                    </div>
                    <div className="reorder-line" />
                    <div className="mini-task">
                      <GripVertical />À traiter cette semaine
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="privacy-band" id="confidentialite">
          <div className="container privacy-layout">
            <div>
              <span className="kicker">La confidentialité, sans détour</span>
              <h2>
                Vos données
                <br />
                restent chez vous.
              </h2>
              <p>
                Pas de serveur à nous pour vos tâches. L’extension ne parle qu’à kSuite, avec votre
                session déjà ouverte.
              </p>
              <Link to="/privacy">
                Notre politique de confidentialité <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="privacy-points">
              <div className="privacy-point">
                <CloudOff />
                <div>
                  <strong>Pas d’intermédiaire pour vos données</strong>
                  <small>Vos messages et vos tâches restent dans kSuite.</small>
                </div>
              </div>
              <div className="privacy-point">
                <Ban />
                <div>
                  <strong>Aucun suivi. Aucune publicité. Aucune revente.</strong>
                  <small>Votre travail n’est pas un produit.</small>
                </div>
              </div>
              <div className="privacy-point">
                <ShieldCheck />
                <div>
                  <strong>Vos réglages vous suivent</strong>
                  <small>
                    Les réglages et les liens tâche-message suivent votre compte de navigateur.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section premium-section" id="premium">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Et pour la suite ?</span>
              <h2>
                Bientôt : Qawet Premium <Sparkles size={23} className="inline text-warm" />
              </h2>
            </div>
            <div className="premium-lines">
              <span>
                <Check />
                Tâches partagées avec l’équipe
              </span>
              <span>
                <Check />
                Rappels avant échéance
              </span>
              <span>
                <Check />
                Vue unifiée des mentions et tâches
              </span>
            </div>
            <p className="premium-note">
              En préparation.{" "}
              <a href="mailto:contact@qawet.com">
                Dites-nous ce qui vous serait utile. <ArrowUpRight size={12} className="inline" />
              </a>
            </p>
          </div>
        </section>

        <section className="waitlist" id="restez-informe">
          <div className="container">
            <span className="kicker">La suite de Qawet</span>
            <h2>De nouveaux superpouvoirs, dans votre boîte mail.</h2>
            <p>
              Nouvelles fonctionnalités, évolutions et nouvelles de Qawet Premium.
              <br />
              Seulement quand il y a du nouveau. Pas de spam.
            </p>
            <WaitlistForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
