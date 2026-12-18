import { createFileRoute } from '@tanstack/react-router';
import { Header, Footer } from '@/components/qawet-shell';
import { ContactLink } from '@/components/contact-link';

const description = 'Confidentialité de Qawet : données de l’extension, nouveautés par e-mail et fonctionnement du site.';
export const Route = createFileRoute('/privacy')({
  head: () => ({ meta: [
    { title: 'Politique de confidentialité — Qawet' },
    { name: 'description', content: description },
    { property: 'og:title', content: 'Politique de confidentialité — Qawet' },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <><Header /><main id="contenu" className="container policy">
    <span className="kicker">Vos données restent chez vous</span>
    <h1>Politique de confidentialité</h1>
    <p className="policy-notice">Document provisoire : les modalités de conservation, de synchronisation et d’exercice des droits restent à préciser par nocodext.studio.</p>
    <h2>Les données de l’extension</h2>
    <p>Qawet utilise votre session kSuite déjà ouverte pour accéder aux textes que vous sélectionnez dans kChat et aux tâches nécessaires aux fonctions que vous utilisez. Vos messages et tâches ne sont pas envoyés à un serveur de Qawet : les tâches restent dans kSuite, chez Infomaniak.</p>
    <p>Les réglages, l’ordre, l’icône et la couleur de vos dossiers Mail, et les liens entre tâches et messages sont conservés avec votre compte de navigateur. Les modalités précises de synchronisation, de suppression et de durée de conservation seront détaillées dans la politique définitive.</p>
    <h2>Les nouveautés par e-mail</h2>
    <p>Le formulaire est destiné aux nouvelles fonctionnalités et aux nouvelles informations sur Qawet Premium, et non à une liste d’attente pour l’extension, déjà disponible. L’envoi est actuellement déconnecté. Lors de son activation, votre adresse e-mail sera transmise à Brevo avec votre consentement. Vous pourrez vous désinscrire à tout moment. Les conditions de conservation seront précisées avant l’activation.</p>
    <p>La protection contre les envois automatisés utilise un compteur temporaire associé à une empreinte de votre adresse réseau, sans stocker cette adresse en clair. Le compteur expire après une heure et est supprimé au prochain envoi au formulaire.</p>
    <h2>La mesure d’audience du site</h2>
    <p>Sur le site hébergé par Lovable, la mesure d’audience n’utilise aucun cookie, ne stocke rien sur votre appareil, ne conserve pas les adresses IP et n’identifie pas les visiteurs. Lovable collecte ces données pour nous. Sa <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">politique de confidentialité</a> explique comment elles sont traitées.</p>
    <p>Elle enregistre les pages visitées, la provenance des visiteurs, leur pays, leur navigateur, leur système d’exploitation et leur type d’appareil, la durée des visites, la vitesse de chargement des pages, les erreurs et les clics sur les boutons et liens. Les données détaillées sont conservées 90 jours et les synthèses quotidiennes un an.</p>
    <p>Nous enregistrons les clics pour chaque visiteur, sauf si son navigateur envoie un signal Global Privacy Control. Nous comptons les statistiques de visite de base pour chaque visiteur : pages visitées, temps passé sur la page, vitesse des pages et erreurs. Cela n’utilise aucun cookie et ne vous identifie pas.</p>
    <h2>L’hébergement et les autres services</h2>
    <p>Notre hébergeur définit un cookie strictement nécessaire. Il garantit que chaque page chargée provient de la même version du site. Il ne contient aucune information vous concernant et expire sous 7 jours.</p>
    <p>Les polices sont chargées depuis Google Fonts. Votre navigateur contacte Google pour récupérer ces fichiers, ce qui lui transmet notamment votre adresse IP et les informations techniques de la requête. Le bouton d’installation ouvre le Chrome Web Store : les règles de confidentialité de Google s’appliquent lorsque vous consultez cette page.</p>
    <h2>Contact et vos droits</h2>
    <p>Aucun suivi publicitaire, aucune publicité, aucune revente de données. Pour une question ou une demande d’accès ou de suppression, écrivez à <ContactLink showAddress label="la page Support" />. Si vous nous écrivez, votre adresse e-mail et le contenu de votre message sont reçus par nocodext.studio et son service de messagerie pour traiter votre demande. L’identification légale du responsable du traitement et les modalités détaillées d’exercice des droits restent à compléter.</p>
    <hr className="my-12" />
    <section lang="en"><span className="kicker">English version</span>
      <h2>Privacy policy</h2>
      <p className="policy-notice">Provisional document: retention, synchronisation and rights procedures remain to be clarified by nocodext.studio.</p>
      <h2>Extension data</h2>
      <p>Qawet uses your existing kSuite session to access selected kChat text and tasks needed for the features you use. Messages and tasks are not sent to a Qawet server. Tasks stay in kSuite, with Infomaniak. Settings, the order, icon and color of your Mail folders, and task-message links follow your browser account. Synchronisation, deletion and retention details will be clarified in the final policy.</p>
      <h2>Product updates by email</h2>
      <p>The form is for new features and Qawet Premium news, not a release waiting list. Email sending is currently disconnected. Once activated, your email address will be sent to Brevo with your consent. You may unsubscribe at any time; retention terms will be specified before activation.</p>
      <p>Anti-spam protection uses a temporary counter associated with a keyed network-address hash, without storing the raw address. Counters expire after one hour and are removed upon the next form submission.</p>
      <h2>Website analytics</h2>
      <p>On the site hosted by Lovable, analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable’s privacy policy</a> explains how it handles it.</p>
      <p>It records pages visited, where visitors came from, their country, browser, operating system and device type, time on site, page loading speed, errors and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.</p>
      <p>We record clicks for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you.</p>
      <h2>Hosting and other services</h2>
      <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      <p>Fonts load from Google Fonts, sending Google your IP address and technical request information. The install button opens the Chrome Web Store, where Google’s privacy rules apply.</p>
      <h2>Contact and rights</h2>
      <p>No advertising tracking, advertising or sale of personal data. For questions, access or deletion requests: <ContactLink showAddress label="the Support page" />. Your email address and message are received by nocodext.studio and its email service to handle your request. Controller identification and detailed rights procedures remain to be completed.</p>
    </section>
  </main><Footer /></>;
}