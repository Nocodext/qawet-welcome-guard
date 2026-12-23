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
    <h2>Les rendez-vous Calendar</h2>
    <p>Quand le texte que vous sélectionnez contient une date ou une heure, Qawet la repère dans votre navigateur : aucun texte n’est envoyé ailleurs pour cela. Il vous propose alors un rendez-vous, créé dans votre Calendar chez Infomaniak seulement après votre confirmation, sans invité ni invitation.</p>
    <p>Pour chaque tâche, Qawet garde sur votre appareil les rendez-vous que vous en avez créés (date, heure, titre, nom du calendrier, identifiant du rendez-vous, adresse du message d’origine et passage sélectionné), afin de les afficher en pastille et de les rouvrir dans Calendar. Quand vous supprimez un rendez-vous dans Calendar, l’extension voit passer la demande de suppression que kSuite envoie à Infomaniak, lit uniquement l’identifiant du rendez-vous dans son adresse, et retire la pastille correspondante. Quand vous le déplacez ou le modifiez, elle fait de même, puis redemande ce seul rendez-vous à Infomaniak, avec votre session, pour mettre à jour la date, l’heure et le titre de la pastille sur votre appareil. Elle ne lit jamais le contenu des demandes que kSuite envoie.</p>
    <h2>Les nouveautés par e-mail</h2>
    <p>Le formulaire est destiné aux nouvelles fonctionnalités et aux nouvelles informations sur Qawet Premium, et non à une liste d’attente pour l’extension, déjà disponible. L’envoi est actuellement déconnecté. Lors de son activation, votre adresse e-mail sera transmise à Brevo avec votre consentement. Vous pourrez vous désinscrire à tout moment. Les conditions de conservation seront précisées avant l’activation.</p>
    <p>La protection contre les envois automatisés utilise un compteur temporaire associé à une empreinte de votre adresse réseau, sans stocker cette adresse en clair. Le compteur expire après une heure et est supprimé au prochain envoi au formulaire.</p>
    <h2>La mesure d’audience du site</h2>
    <p>Le site est hébergé par Cloudflare, qui nous fournit des statistiques de fréquentation : pages consultées, provenance des visites, pays, type de navigateur et d’appareil, vitesse de chargement. Cette mesure n’utilise aucun cookie, ne stocke rien sur votre appareil et ne cherche pas à identifier les visiteurs. Ses conditions de traitement et de conservation sont celles de Cloudflare, décrites dans sa <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">politique de confidentialité</a>.</p>
    <p>Nous utilisons aussi Google Search Console pour voir comment le site apparaît dans les résultats de recherche de Google (requêtes, pages affichées, erreurs d’exploration). Ces données viennent de Google Search et non de votre navigation sur ce site : cet outil ne dépose rien sur votre appareil lors de votre visite.</p>
    <h2>L’hébergement et les autres services</h2>
    <p>Cloudflare, qui sert le site, reçoit votre adresse IP et les informations techniques de chaque requête pour acheminer les pages et protéger le site. Le site ne dépose aucun cookie. Votre choix de thème clair ou sombre est mémorisé dans le stockage local de votre navigateur et n’est jamais envoyé à un serveur.</p>
    <p>Les polices sont chargées depuis Google Fonts. Votre navigateur contacte Google pour récupérer ces fichiers, ce qui lui transmet notamment votre adresse IP et les informations techniques de la requête. Le bouton d’installation ouvre le Chrome Web Store : les règles de confidentialité de Google s’appliquent lorsque vous consultez cette page.</p>
    <h2>Contact et vos droits</h2>
    <p>Aucun suivi publicitaire, aucune publicité, aucune revente de données. Pour une question ou une demande d’accès ou de suppression, écrivez à <ContactLink showAddress label="la page Support" />. Si vous nous écrivez, votre adresse e-mail et le contenu de votre message sont reçus par nocodext.studio et son service de messagerie pour traiter votre demande. L’identification légale du responsable du traitement et les modalités détaillées d’exercice des droits restent à compléter.</p>
    <hr className="my-12" />
    <section lang="en"><span className="kicker">English version</span>
      <h2>Privacy policy</h2>
      <p className="policy-notice">Provisional document: retention, synchronisation and rights procedures remain to be clarified by nocodext.studio.</p>
      <h2>Extension data</h2>
      <p>Qawet uses your existing kSuite session to access selected kChat text and tasks needed for the features you use. Messages and tasks are not sent to a Qawet server. Tasks stay in kSuite, with Infomaniak. Settings, the order, icon and color of your Mail folders, and task-message links follow your browser account. Synchronisation, deletion and retention details will be clarified in the final policy.</p>
      <h2>Calendar appointments</h2>
      <p>When the text you select contains a date or a time, Qawet spots it in your browser: no text is sent anywhere else for this. It then suggests an appointment, created in your Calendar at Infomaniak only after you confirm, with no guest and no invitation.</p>
      <p>For each task, Qawet keeps on your device the appointments you created from it (date, time, title, calendar name, appointment id, original message URL and selected passage), to show them as chips and reopen them in Calendar. When you delete an appointment in Calendar, the extension sees the deletion request that kSuite sends to Infomaniak, reads only the appointment id in its address, and removes the matching chip. When you move or edit it, it does the same, then asks Infomaniak for that single appointment again, with your session, to update the chip’s date, time and title on your device. It never reads the content of the requests kSuite sends.</p>
      <h2>Product updates by email</h2>
      <p>The form is for new features and Qawet Premium news, not a release waiting list. Email sending is currently disconnected. Once activated, your email address will be sent to Brevo with your consent. You may unsubscribe at any time; retention terms will be specified before activation.</p>
      <p>Anti-spam protection uses a temporary counter associated with a keyed network-address hash, without storing the raw address. Counters expire after one hour and are removed upon the next form submission.</p>
      <h2>Website analytics</h2>
      <p>The site is hosted by Cloudflare, which provides us with visit statistics: pages viewed, where visits come from, country, browser and device type, and page loading speed. This measurement uses no cookies, stores nothing on your device and does not try to identify visitors. How it is processed and retained is governed by Cloudflare’s <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">privacy policy</a>.</p>
      <p>We also use Google Search Console to see how the site appears in Google search results (queries, pages shown, crawl errors). This data comes from Google Search, not from your browsing on this site: the tool places nothing on your device when you visit.</p>
      <h2>Hosting and other services</h2>
      <p>Cloudflare, which serves the site, receives your IP address and the technical details of each request in order to deliver the pages and protect the site. The site sets no cookies. Your light or dark theme choice is kept in your browser’s local storage and is never sent to a server.</p>
      <p>Fonts load from Google Fonts, sending Google your IP address and technical request information. The install button opens the Chrome Web Store, where Google’s privacy rules apply.</p>
      <h2>Contact and rights</h2>
      <p>No advertising tracking, advertising or sale of personal data. For questions, access or deletion requests: <ContactLink showAddress label="the Support page" />. Your email address and message are received by nocodext.studio and its email service to handle your request. Controller identification and detailed rights procedures remain to be completed.</p>
    </section>
  </main><Footer /></>;
}