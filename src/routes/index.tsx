import { createFileRoute, Link } from '@tanstack/react-router';
import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  Check,
  Chrome,
  CloudOff,
  GripVertical,
  ListTodo,
  LockKeyhole,
  MessageSquare,
  MousePointer2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { TuilesCard } from '@/components/tuiles-card';
import { Button } from '@/components/ui/button';
import { Header, Footer, NotifyButton } from '@/components/qawet-shell';
import { WorkspaceDemo } from '@/components/workspace-demo';
import { WaitlistForm } from '@/components/waitlist-form';
import capture from '@/assets/qawet-message-tasks-full.webp.asset.json';

const description = 'Qawet ajoute à kSuite les Power Features qui lui manquent : tâches liées aux messages, conversations en tuiles et organisation sur mesure.';
const title = 'Qawet — Les Power Features qui manquent à kSuite';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main id="contenu">
        <section className="hero">
          <div className="container hero-inner">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              L’extension Chrome qui complète kSuite
            </span>
            <h1>
              Qawet ajoute à kSuite <span className="gradient-text">les Power Features</span> qui lui manquent.
            </h1>
            <p className="hero-description">
              Tâches liées à vos messages, conversations en tuiles et organisation sur mesure : des ajouts utiles,
              directement intégrés à votre espace de travail.
            </p>
            <div className="hero-actions">
              <NotifyButton />
              <div className="install-wrap">
                <Button variant="outline" disabled className="cta" aria-describedby="chrome-coming">
                  <Chrome />
                  Installer sur Chrome
                </Button>
                <small id="chrome-coming">Bientôt sur le Chrome Web Store</small>
              </div>
            </div>
            <div className="hero-notes">
              <span><ShieldCheck /> Aucun suivi</span>
              <span><LockKeyhole /> Vos données restent chez vous</span>
              <span><Check /> Simplement dans kSuite</span>
            </div>
            <div className="capture-wrap">
              <div className="browser capture-frame">
                <img
                  className="product-capture"
                  src={capture.url}
                  width="1400"
                  height="1140"
                  alt="Capture « Tâches dans kChat » : un message kChat transformé en tâche dans le panneau de droite."
                  fetchPriority="high"
                />
              </div>
              <p className="browser-caption"><span>Aperçu illustratif</span> Capture « Tâches dans kChat »</p>
            </div>
          </div>
        </section>

        <div className="trust-strip">
          <div className="container trust-inner">
            <span><ListTodo /> Tâches liées à vos messages</span>
            <span><MessageSquare /> Conversations en tuiles</span>
            <span><MousePointer2 /> Organisation sur mesure</span>
          </div>
        </div>

        <section className="section task-feature" id="taches">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Power Feature 01 · Tâches dans kChat</span>
              <h2>kChat n’a pas de liste de tâches.<br /><span className="gradient-text">Qawet l’ajoute.</span></h2>
              <p>Du message à la tâche, et retour. Les échanges avancent, sans perdre les choses à faire.</p>
            </div>
            <WorkspaceDemo />
            <div className="steps">
              <div>
                <span className="step-number">1</span>
                <h3>Sélectionnez un texte<br />dans un message kChat</h3>
                <p>Une demande, une idée, quelque chose à faire.</p>
              </div>
              <div>
                <span className="step-number">2</span>
                <h3>Il devient une tâche,<br />en un clic</h3>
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

        <section className="section features" id="fonctions">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Les autres Power Features</span>
              <h2>De petits ajouts. <span className="gradient-text">Une vraie différence.</span></h2>
              <p>Qawet complète vos habitudes dans kSuite. Il ne vous demande pas de les changer.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <div className="feature-icon"><ListTodo size={20} /></div>
                <h3>kTodos partout dans kSuite</h3>
                <p>Le panneau Tâches n’existe que dans Mail et Calendar. Qawet l’ajoute dans la barre latérale de kSuite et en haut de kChat. Mêmes tâches, mêmes agendas.</p>
                <div className="feature-visual">
                  <div className="mini-task"><ListTodo />Mes tâches</div>
                  <ArrowRight size={18} className="text-muted-foreground" />
                  <div className="mini-task"><Check />Dans kSuite</div>
                </div>
              </article>
              <article className="feature-card">
                <div className="feature-icon"><MessageSquare size={20} /></div>
                <h3>Le contexte, toujours à portée</h3>
                <p>Chaque tâche garde le lien vers son message d’origine. Les passages liés à une tâche en cours restent discrètement soulignés dans kChat.</p>
                <div className="feature-visual">
                  <div className="mini-stack">
                    <div className="mini-task"><span className="selected-text">Préparer la maquette pour vendredi</span></div>
                    <div className="mini-task"><ArrowUpRight />Retrouver le message d’origine</div>
                  </div>
                </div>
              </article>
              <article className="feature-card">
                <div className="feature-icon"><GripVertical size={20} /></div>
                <h3>Tâches et dossiers Mail réordonnables</h3>
                <p>Glissez vos tâches et dossiers à la bonne place. Un séparateur bleu indique où la ligne se posera. Le même ordre dans kTodos, Mail et Calendar.</p>
                <div className="feature-visual">
                  <div className="mini-stack">
                    <div className="mini-task"><GripVertical />Projet web</div>
                    <div className="reorder-line" />
                    <div className="mini-task"><GripVertical />À traiter cette semaine</div>
                  </div>
                </div>
              </article>
              <TuilesCard />
            </div>
          </div>
        </section>

        <section className="privacy-band" id="confidentialite">
          <div className="container privacy-layout">
            <div>
              <span className="kicker">La confidentialité, sans détour</span>
              <h2>Vos données<br />restent chez vous.</h2>
              <p>Pas de serveur à nous pour vos tâches. L’extension ne parle qu’à kSuite, avec votre session déjà ouverte.</p>
              <Link to="/confidentialite">Notre politique de confidentialité <ArrowUpRight size={15} /></Link>
            </div>
            <div className="privacy-points">
              <div className="privacy-point"><CloudOff /><div><strong>Pas d’intermédiaire pour vos données</strong><small>Vos messages et vos tâches restent dans kSuite.</small></div></div>
              <div className="privacy-point"><Ban /><div><strong>Aucun suivi. Aucune publicité. Aucune revente.</strong><small>Votre travail n’est pas un produit.</small></div></div>
              <div className="privacy-point"><ShieldCheck /><div><strong>Vos réglages vous suivent</strong><small>Les réglages et les liens tâche-message suivent votre compte de navigateur.</small></div></div>
            </div>
          </div>
        </section>

        <section className="section premium-section">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">Et pour la suite ?</span>
              <h2>Bientôt : Qawet Premium <Sparkles size={23} className="inline text-warm" /></h2>
            </div>
            <div className="premium-lines">
              <span><Check />Tâches partagées avec l’équipe</span>
              <span><Check />Rappels avant échéance</span>
              <span><Check />Vue unifiée des mentions et tâches</span>
            </div>
            <p className="premium-note">En préparation. <a href="mailto:contact@qawet.com">Dites-nous ce qui vous serait utile. <ArrowUpRight size={12} className="inline" /></a></p>
          </div>
        </section>

        <section className="waitlist" id="restez-informe">
          <div className="container">
            <span className="kicker">Restez informé</span>
            <h2>Soyez prévenu de la sortie.</h2>
            <p>Un e-mail à la publication, puis seulement quand il y a du nouveau.<br />Pas de spam.</p>
            <WaitlistForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
