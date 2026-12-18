import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Header, Footer } from '@/components/qawet-shell';
import { Button } from '@/components/ui/button';
import { ContactLink } from '@/components/contact-link';

// Page de support : adresse indiquée comme « URL d'assistance » dans la fiche du Chrome Web Store. Doit rester publique et répondre 200.
const description = 'Aide et contact pour Qawet, l’extension qui complète kSuite : questions fréquentes, signaler un problème, nous écrire.';
export const Route = createFileRoute('/support')({
 head: () => ({ meta: [
  { title: 'Support — Qawet' }, { name: 'description', content: description },
  { property: 'og:title', content: 'Support — Qawet' }, { property: 'og:description', content: description },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
 ] }),
 component: Support,
});


function Support() {
 return <><Header /><main id="contenu" className="container policy">
  <span className="kicker">Aide et contact</span>
  <h1>Support Qawet</h1>
  <p>Une question, un problème, une idée ? Écrivez-nous, nous répondons dès que possible.</p>
  <p><Button asChild className="cta"><ContactLink subject="Support Qawet" label="Écrire au support"> <ArrowUpRight size={15} /></ContactLink></Button></p>

  <h2>Questions fréquentes</h2>
  <h3>Qawet ne s’affiche pas dans kSuite</h3>
  <p>Qawet agit uniquement sur les pages kSuite, kChat, Mail et Calendar d’Infomaniak, dans Chrome. Vérifiez que vous êtes connecté à kSuite, puis rechargez la page : après l’installation ou une mise à jour, les pages déjà ouvertes doivent être rechargées.</p>
  <h3>« Écriture impossible : ouvrez Mail une fois »</h3>
  <p>Pour créer ou modifier une tâche, Qawet a besoin du jeton de sécurité que Mail crée à l’ouverture. Ouvrez Mail une fois dans kSuite, puis réessayez.</p>
  <h3>Je veux masquer ou désactiver une fonction</h3>
  <p>Cliquez sur le logo Qawet dans la barre latérale de kSuite, onglet kChat : l’interrupteur « kTodos by Qawet » désactive toute la fonction, et « Messages liés à une tâche » permet de masquer le soulignement dans kChat.</p>
  <h3>Où sont mes données ?</h3>
  <p>Vos tâches restent dans kSuite, chez Infomaniak. Les réglages et les liens entre tâches et messages sont conservés avec votre compte de navigateur. Qawet n’envoie rien à un serveur qui lui est propre. Détails dans la <Link to="/privacy">politique de confidentialité</Link>.</p>
  <h3>Comment désinstaller Qawet ?</h3>
  <p>Ouvrez la page des extensions de votre navigateur et supprimez Qawet. Vos tâches restent dans kSuite.</p>

  <h2>Signaler un problème</h2>
  <p>Pour que nous puissions reproduire le problème, indiquez dans votre message : le navigateur et sa version, la version de Qawet (visible dans la page des extensions), l’application kSuite concernée (kChat, Mail ou Calendar), les étapes qui mènent au problème et, si possible, une capture d’écran. Ne joignez pas de capture qui montre des messages, des noms ou des tâches confidentiels.</p>

  <h2>Qawet et Infomaniak</h2>
  <p>Qawet est un produit indépendant, édité par nocodext.studio, non affilié à Infomaniak. Pour un problème de compte, de facturation ou de disponibilité de kSuite lui-même, contactez le support d’Infomaniak.</p>

  <hr className="my-12" />
  <section lang="en"><span className="kicker">English version</span>
   <h2>Qawet support</h2>
   <p>A question, a problem, an idea? Write to us and we will answer as soon as we can.</p>
   <p><Button asChild className="cta"><ContactLink subject="Support Qawet" label="Contact support"> <ArrowUpRight size={15} /></ContactLink></Button></p>
   <h2>Frequently asked questions</h2>
   <h3>Qawet does not appear in kSuite</h3>
   <p>Qawet only acts on Infomaniak’s kSuite, kChat, Mail and Calendar pages, in Chrome. Make sure you are signed in to kSuite, then reload the page: pages that were already open must be reloaded after an installation or an update.</p>
   <h3>“Écriture impossible : ouvrez Mail une fois” (cannot write: open Mail once)</h3>
   <p>To create or edit a task, Qawet needs the security token that Mail creates when it opens. Open Mail once in kSuite, then try again.</p>
   <h3>I want to hide or turn off a feature</h3>
   <p>Click the Qawet logo in the kSuite sidebar, kChat tab: the “kTodos by Qawet” switch turns the whole feature off, and “Messages liés à une tâche” hides the underlining in kChat.</p>
   <h3>Where is my data?</h3>
   <p>Your tasks stay in kSuite, with Infomaniak. Settings and task-message links follow your browser account. Qawet sends nothing to a server of its own. See the <Link to="/privacy">privacy policy</Link> for details.</p>
   <h3>How do I uninstall Qawet?</h3>
   <p>Open your browser’s extensions page and remove Qawet. Your tasks stay in kSuite.</p>
   <h2>Reporting a problem</h2>
   <p>To help us reproduce it, include your browser and version, the Qawet version (shown on the extensions page), the kSuite application involved (kChat, Mail or Calendar), the steps that lead to the problem and, if possible, a screenshot. Do not attach screenshots that show confidential messages, names or tasks.</p>
   <h2>Qawet and Infomaniak</h2>
   <p>Qawet is an independent product published by nocodext.studio and is not affiliated with Infomaniak. For account, billing or availability issues with kSuite itself, please contact Infomaniak support.</p>
  </section>
 </main><Footer /></>;
}
