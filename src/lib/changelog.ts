// Journal des nouveautés. Une entrée par version publiée, la plus récente en premier.
// Texte écrit « produit » : ce que le visiteur gagne, pas ce que le code a changé.
// La première entrée donne le numéro de version affiché sur le site.

export type ChangeKind = 'nouveau' | 'mieux' | 'retire';
/** `anchor` : identifiant (id) de l'élément de la page d'accueil qui illustre cette ligne ; la ligne y renvoie. Absent : rien à montrer sur l'accueil. */
export type Change = { kind: ChangeKind; area: string; text: string; anchor?: string };
export type Release = { version: string; date: string; headline: string; changes: Change[] };

export const RELEASES: Release[] = [
  {
    version: '0.4.1',
    date: '2026-12-23',
    headline: 'Du message au rendez-vous, sans quitter kChat',
    changes: [
      { kind: 'nouveau', area: 'Rendez-vous', text: 'Un message parle d’une réunion ? Sélectionnez le passage : Qawet repère la date et l’heure (« jeudi à 15 h », « demain entre 15 h et 17 h ») et vous propose le rendez-vous dans Calendar. Rien n’est créé sans votre accord : vous relisez, puis vous validez ou vous ignorez.', anchor: 'taches' },
      { kind: 'nouveau', area: 'Rendez-vous', text: 'Plusieurs dates dans un même message : les propositions s’empilent en feuilles, une par rendez-vous. Une période (« le 5-6 », le mois figurant dans le message) devient un rendez-vous sur la journée entière.', anchor: 'taches' },
      { kind: 'nouveau', area: 'Rendez-vous', text: 'Chaque rendez-vous créé apparaît en pastille sur sa tâche : un clic rouvre sa fenêtre dans Calendar, et si vous le supprimez dans Calendar, la pastille disparaît d’elle-même. Si vous le déplacez dans Calendar, la pastille suit.', anchor: 'taches' },
      { kind: 'mieux', area: 'Rendez-vous', text: 'Rouvrir un rendez-vous éloigné dans le temps est bien plus rapide : Calendar saute directement à la bonne date, sans changer de vue ni défiler semaine par semaine. Le bloc du rendez-vous vibre un instant pour qu’on le repère.', anchor: 'taches' },
      { kind: 'mieux', area: 'Rendez-vous', text: 'Le résumé d’un rendez-vous se déplie un à la fois sous la tâche, avec une flèche au survol qui indique qu’un clic l’ouvre dans Calendar, et un indicateur de chargement pendant l’ouverture.', anchor: 'taches' },
      { kind: 'mieux', area: 'Dates', text: '« Demain » ou « jeudi » se comptent depuis le jour où le message a été écrit, pas depuis aujourd’hui. « Entre 15 h et 17 h 40 » donne un rendez-vous qui commence à 15 h et se termine une heure après la dernière heure citée.', anchor: 'taches' },
      { kind: 'mieux', area: 'Message → tâche', text: 'Le titre de la tâche est reformulé en note à soi-même, et une échéance repérée (« avant jeudi ») devient sa date limite.', anchor: 'taches' },
      { kind: 'nouveau', area: 'kTodos', text: 'kTodos se détache dans sa propre fenêtre, rangée contre le navigateur : vos tâches restent visibles pendant que vous travaillez ailleurs.', anchor: 'taches' },
      { kind: 'nouveau', area: 'kTodos', text: 'La recherche de tâches surligne le mot trouvé dans le titre et en cite un extrait de la description.', anchor: 'taches' },
      { kind: 'mieux', area: 'kTodos', text: 'Les échéances se colorent (rouge en retard, orange aujourd’hui ou demain, vert plus loin) et ouvrent Calendar à la bonne date.', anchor: 'taches' },
    ],
  },
  {
    version: '0.3.2',
    date: '2026-12-18',
    headline: 'Le choix d’icône devient presque automatique',
    changes: [
      { kind: 'mieux', area: 'Dossiers Mail', text: 'Le sélecteur d’icônes propose d’emblée celles qui correspondent au nom du dossier : « Banque », « Assurances », « Formation »… Un bouton « Appliquer » valide et ferme le panneau.', anchor: 'icones-dossiers' },
      { kind: 'mieux', area: 'Dossiers Mail', text: 'La recherche d’icônes comprend davantage de mots, et le pluriel ne la gêne plus.', anchor: 'icones-dossiers' },
      { kind: 'mieux', area: 'Grille kSuite', text: 'Dans la grille, Calendar se charge sans erreur, et l’alerte « Opération interdite » n’apparaît plus.', anchor: 'tmux' },
      { kind: 'mieux', area: 'Grille kSuite', text: 'La grille et les fenêtres groupées ont désormais leurs propres icônes, qu’on ne confond plus avec celles de kSuite.', anchor: 'tmux' },
      { kind: 'retire', area: 'Fenêtres groupées', text: 'Le bouton « Détacher » disparaît : votre navigateur sait déjà sortir un onglet dans sa propre fenêtre. « Réintégrer » reste disponible dans les fenêtres groupées.', anchor: 'tuiles' },
    ],
  },
  {
    version: '0.3.1',
    date: '2026-12-18',
    headline: 'Une grille plus lisible et plus fiable',
    changes: [
      { kind: 'mieux', area: 'Grille kSuite', text: 'Chaque carte de la grille reçoit un fin liseré argenté, visible sur tous les fonds, qui la détache de sa voisine.', anchor: 'tmux' },
      { kind: 'mieux', area: 'Grille kSuite', text: 'Si la grille n’a pas pu s’ouvrir une fois, Qawet ne vous impose plus les fenêtres groupées ensuite : l’échec est oublié au redémarrage du navigateur ou de l’extension.', anchor: 'tmux' },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-17',
    headline: 'Des dossiers à votre couleur, des conversations qui restent à l’écran',
    changes: [
      { kind: 'nouveau', area: 'Dossiers Mail', text: 'Icône et couleur pour chaque dossier Mail : cliquez l’icône d’un dossier, choisissez une couleur et une icône, en contour ou en plein. La ligne du dossier prend la teinte choisie.', anchor: 'icones-dossiers' },
      { kind: 'nouveau', area: 'Fenêtres groupées', text: 'Vos conversations kChat dans de petites fenêtres groupées en grille : elles restent visibles quand vous travaillez ailleurs, et un clic remet chacune dans son app.', anchor: 'tuiles' },
      { kind: 'nouveau', area: 'Conversations', text: 'Une page « tmux » pour suivre plusieurs conversations à la fois, avec des onglets de groupes et les messages en temps réel.' },
      { kind: 'mieux', area: 'Fenêtres groupées', text: 'Les fenêtres se placent toutes seules sans masquer votre navigateur, et un bouton « Ranger » les remet en ordre.', anchor: 'tuiles' },
      { kind: 'mieux', area: 'Tuiles', text: 'Les tuiles de conversation sont plus aérées et portent une ombre plus nette, pour les distinguer de la page.', anchor: 'tuiles' },
    ],
  },
];

export const LATEST_VERSION: string = RELEASES[0]?.version ?? '';
