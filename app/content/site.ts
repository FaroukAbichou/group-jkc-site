// All words and project data live here. Swap this file for CMS data later: keep the same shape.
export interface Project {
  id: string; name: string; client: string; kind: string; where: string
  text: string; did: string[]; bg: string; ink: string; hot: string
}
export interface SiteText {
  ui: Record<string, string>
  projects: Project[]
  services: [title: string, picture: string, text: string][]
  about: [title: string, text: string][]
  clients: string[]
  team: [name: string, role: string][]
  stages: [title: string, text: string][]
  principles: [title: string, text: string][]
}
export type Locale = 'en' | 'fr'

const RED = '#d8251f', BLACK = '#141414', PAPER = '#ecebe8'
// colors per project: bg = screen, ink = text and hand, hot = arc
const look: Record<string, Pick<Project, 'bg' | 'ink' | 'hot'>> = {
  focus: { bg: PAPER, ink: BLACK, hot: RED },
  polykar: { bg: BLACK, ink: '#f3f2ef', hot: RED },
  jubilee: { bg: '#c9c8c5', ink: BLACK, hot: RED },
  slgo: { bg: '#242425', ink: '#f3f2ef', hot: '#ee3b33' },
  serafino: { bg: RED, ink: '#ffffff', hot: BLACK },
}
const project = (id: string, name: string, client: string, kind: string, where: string, text: string, did: string[]): Project =>
  ({ id, name, client, kind, where, text, did, ...look[id]! })

const clients = ['Focus USA', 'La Fondation Polykar', 'Jubilee Arts', 'St. Lawrence Global Observatory', 'Serafino', 'The World Partnership Golf']

export const site: Record<Locale, SiteText> = {
  en: {
    ui: {
      work: 'Work', agency: 'Agency', method: 'Method', contact: 'Contact', list: 'List', close: 'Close', pause: 'Pause', play: 'Play', other: 'FR',
      hint: 'A borderless creative agency. Scroll, drag or use the arrow keys to turn the clock.',
      view: 'View project', next: 'Next project', client: 'Client', type: 'Type', place: 'Place and date', did: 'What we did', open: 'Open',
      agencyIntro: 'A borderless creative agency, directed from Montreal, with teams in Canada, Asia and the United States.',
      statement: 'For more than 20 years we have helped organizations of every size grow, with brands that take a stand, events people want to attend and websites that tell their story.',
      tag: 'A borderless creative agency for your business, your brand or your event.', enter: 'Scroll to see the work', about: 'How we work',
      services: 'What we do', clients: 'Who we work with', team: 'Who we are',
      methodIntro: 'Four stages, one turn of the clock, and a handpicked team beside you all the way round.',
      principles: 'What we hold to',
      start: 'Start a project', contactPage: 'Contact page', website: 'Website', email: 'Email', emailTodo: 'Add your address here',
      copy: 'Copy', copied: 'Copied', select: 'Select to copy', montreal: 'Montreal, Canada', toronto: 'Toronto, Canada', now: 'Local time in our studios',
      offices: 'Group JKC, Montreal and Toronto', stand: 'The pictures, icons, posters and page previews in this story are illustrations, not the original work.', prevItem: 'Previous', nextItem: 'Next',
      draft: 'Concept redesign, not the official site. Stand-in pictures.',
    },
    projects: [
      project('focus', 'Focus USA', 'Focus Humanitarian Assistance USA', 'Brand, website and campaigns', '2021',
        'Focus helps communities prepare for disasters and recover from them. We reviewed how it communicates, set a new strategy, and rebuilt the identity and website around it.',
        ['Communication audit', 'Communication strategy', 'Brand identity', 'Website', 'Social media and newsletters', 'Preparedness videos']),
      project('polykar', 'Polykar', 'La Fondation Polykar', 'Brand identity and website', '2021',
        'The foundation funds community projects around the world. We gave it an identity of its own, and a brochure and website that show donors what their support makes possible.',
        ['Brand identity', 'Website', 'Print brochure', 'E-brochure']),
      project('jubilee', 'Jubilee Arts', 'Jubilee Arts', 'Event branding', 'Lisbon, 2018',
        'The first International Arts Festival brought a talent showcase, a film festival and an art gallery to Lisbon. One identity holds all three together and carried the launch worldwide.',
        ['Festival identity', 'Launch campaign', 'Posters', 'Event materials']),
      project('slgo', 'SLGO', 'St. Lawrence Global Observatory', 'Rebrand and website', 'St. Lawrence River',
        'The observatory opens up live data about the river and its ecosystem. We renewed its identity, drew four icons from the letter O in its logo, and built a bilingual website of more than 500 pages.',
        ['Identity', 'Icon set', 'Data visualization', 'Website in English and French']),
      project('serafino', 'Serafino', 'Serafino', 'Website and online shop', 'Montreal',
        'Serafino has made fine jewelry in Montreal since 1999. We redesigned its website and added a shop where every piece gets a space of its own.',
        ['Website redesign', 'Online shop']),
    ],
    services: [
      ['Strategy', 'slgo', 'We turn your goals into a clear plan: who to reach, what to say and where to say it.'],
      ['Branding', 'polykar', 'Names, identities and guidelines that give you a point of view people recognize.'],
      ['Art direction', 'serafino', 'One visual idea, carried through photography, film, print and screen.'],
      ['Event marketing', 'jubilee', 'Identity, promotion and materials for events, from the first announcement to the last guest.'],
      ['UI and UX design', 'focus', 'Sites and apps that are simple to use, planned around the people who need them.'],
      ['Web development', 'studio', 'Front end and back end built together, including online shops and sites your team can update.'],
    ],
    about: [
      ['Global but local', 'A core team in Montreal leads every project and brings in specialists from Canada, Asia and the United States.'],
      ['One team, start to finish', 'We choose the right people for you, and they work beside your own team from planning to launch, in print and online.'],
      ['Does design matter?', 'We think it matters more than ever. It shapes the things you use every day, and it can do real good.'],
      ['Giving back', 'Each year we give creative services to non-profits such as The World Partnership Golf, which raises funds to fight poverty in Africa and Asia.'],
    ],
    clients,
    team: [['Karim Jeraj', 'Founder'], ['Melanie Bergeron', 'Media strategy'], ['Heather Hodgman', 'Content strategy'], ['Simon Jutras', 'Project management'], ['Tovo Razakaria', 'System administration']],
    stages: [
      ['Strategy', 'We start with your goals and your audience, then agree on the story you need to tell.'],
      ['Design', 'We share ideas as a group, pick the strongest one, and shape the identity, pages or event around it.'],
      ['Build', 'Our developers, writers and media team make it real, with one project manager keeping everything on track.'],
      ['Launch', 'Everything is checked for quality before it goes out. Then we put it in front of the right people.'],
    ],
    principles: [
      ['Design matters', 'It is in the chair you sit on and the phone in your hand. Good design can also be a force for good.'],
      ['Share ideas early', 'The best ones come from putting people around a table and talking.'],
      ['Keep it simple', 'A clear idea, done well, beats a complicated one.'],
      ['Global but local', 'Specialists from around the world, led by a core team in Montreal.'],
      ['Care about details', 'Neat work and full quality checks, even when the deadline is close.'],
      ['Give something back', 'Every year we offer creative services to non-profits, including The World Partnership Golf.'],
    ],
  },
  fr: {
    ui: {
      work: 'Projets', agency: 'Agence', method: 'Méthode', contact: 'Contact', list: 'Liste', close: 'Fermer', pause: 'Pause', play: 'Lecture', other: 'EN',
      hint: 'Une agence créative sans frontières. Faites défiler, glissez ou utilisez les flèches pour tourner l’horloge.',
      view: 'Voir le projet', next: 'Projet suivant', client: 'Client', type: 'Type', place: 'Lieu et date', did: 'Notre travail', open: 'Ouvrir',
      agencyIntro: 'Une agence créative sans frontières, dirigée depuis Montréal, avec des équipes au Canada, en Asie et aux États-Unis.',
      statement: 'Depuis plus de 20 ans, nous aidons des organisations de toutes tailles à grandir, avec des marques qui s’affirment, des événements où l’on veut être et des sites qui racontent leur histoire.',
      tag: 'Une agence créative sans frontières pour votre entreprise, votre marque ou votre événement.', enter: 'Défilez pour voir les projets', about: 'Notre façon de travailler',
      services: 'Ce que nous faisons', clients: 'Avec qui nous travaillons', team: 'Qui nous sommes',
      methodIntro: 'Quatre étapes, un tour d’horloge, et une équipe choisie pour vous à vos côtés du début à la fin.',
      principles: 'Ce qui nous guide',
      start: 'Démarrer un projet', contactPage: 'Page de contact', website: 'Site web', email: 'Courriel', emailTodo: 'Ajoutez votre adresse ici',
      copy: 'Copier', copied: 'Copié', select: 'Sélectionnez pour copier', montreal: 'Montréal, Canada', toronto: 'Toronto, Canada', now: 'L’heure dans nos studios',
      offices: 'Group JKC, Montréal et Toronto', stand: 'Les images, icônes, affiches et aperçus de pages de ce projet sont des illustrations, pas le travail original.', prevItem: 'Précédent', nextItem: 'Suivant',
      draft: 'Maquette conceptuelle, pas le site officiel. Images provisoires.',
    },
    projects: [
      project('focus', 'Focus USA', 'Focus Humanitarian Assistance USA', 'Marque, site web et campagnes', '2021',
        'Focus aide les communautés à se préparer aux catastrophes et à s’en relever. Nous avons évalué ses communications, défini une nouvelle stratégie, puis repensé son identité et son site.',
        ['Audit de communication', 'Stratégie de communication', 'Identité de marque', 'Site web', 'Réseaux sociaux et infolettres', 'Vidéos de prévention']),
      project('polykar', 'Polykar', 'La Fondation Polykar', 'Identité de marque et site web', '2021',
        'La fondation finance des projets communautaires partout dans le monde. Nous lui avons donné sa propre identité, ainsi qu’une brochure et un site qui montrent aux donateurs ce que leur soutien rend possible.',
        ['Identité de marque', 'Site web', 'Brochure imprimée', 'Brochure numérique']),
      project('jubilee', 'Jubilee Arts', 'Jubilee Arts', 'Image de marque d’événement', 'Lisbonne, 2018',
        'Le premier International Arts Festival a réuni à Lisbonne un concours de talents, un festival de films et une galerie d’art. Une seule identité relie les trois et a porté le lancement dans le monde entier.',
        ['Identité du festival', 'Campagne de lancement', 'Affiches', 'Supports d’événement']),
      project('slgo', 'OGSL', 'Observatoire global du Saint-Laurent', 'Nouvelle image et site web', 'Fleuve Saint-Laurent',
        'L’observatoire donne accès à des données en direct sur le fleuve et son écosystème. Nous avons renouvelé son identité, dessiné quatre icônes à partir de la lettre O de son logo et créé un site bilingue de plus de 500 pages.',
        ['Identité', 'Jeu d’icônes', 'Visualisation de données', 'Site en français et en anglais']),
      project('serafino', 'Serafino', 'Serafino', 'Site web et boutique en ligne', 'Montréal',
        'Serafino crée des bijoux d’art à Montréal depuis 1999. Nous avons repensé son site et ajouté une boutique où chaque pièce a son propre espace.',
        ['Refonte du site', 'Boutique en ligne']),
    ],
    services: [
      ['Stratégie', 'slgo', 'Nous transformons vos objectifs en un plan clair : à qui parler, quoi dire et où le dire.'],
      ['Image de marque', 'polykar', 'Des noms, des identités et des guides qui vous donnent un point de vue reconnaissable.'],
      ['Direction artistique', 'serafino', 'Une idée visuelle, portée par la photo, le film, l’imprimé et l’écran.'],
      ['Événementiel', 'jubilee', 'Identité, promotion et supports, de la première annonce au dernier invité.'],
      ['Design UI et UX', 'focus', 'Des sites et des applications simples, pensés pour les personnes qui s’en servent.'],
      ['Développement web', 'studio', 'L’interface et le serveur conçus ensemble, y compris des boutiques et des sites que votre équipe peut modifier.'],
    ],
    about: [
      ['Mondial et local', 'Une équipe centrale à Montréal dirige chaque projet et fait appel à des spécialistes au Canada, en Asie et aux États-Unis.'],
      ['Une équipe, du début à la fin', 'Nous choisissons les bonnes personnes pour vous. Elles travaillent avec votre équipe, de la planification au lancement, sur papier comme en ligne.'],
      ['Le design, est-ce important ?', 'Plus que jamais, selon nous. Il façonne les objets de tous les jours, et il peut faire beaucoup de bien.'],
      ['Redonner', 'Chaque année, nous offrons des services créatifs à des organismes comme The World Partnership Golf, qui recueille des fonds contre la pauvreté en Afrique et en Asie.'],
    ],
    clients: clients.map(c => c.startsWith('St.') ? 'Observatoire global du Saint-Laurent' : c),
    team: [['Karim Jeraj', 'Fondateur'], ['Melanie Bergeron', 'Stratégie média'], ['Heather Hodgman', 'Stratégie de contenu'], ['Simon Jutras', 'Gestion de projet'], ['Tovo Razakaria', 'Administration des systèmes']],
    stages: [
      ['Stratégie', 'Nous partons de vos objectifs et de votre public, puis nous choisissons ensemble l’histoire à raconter.'],
      ['Design', 'Nous partageons nos idées en groupe, gardons la plus forte et construisons l’identité, les pages ou l’événement autour d’elle.'],
      ['Création', 'Nos développeurs, nos rédacteurs et notre équipe média lui donnent vie, avec un seul gestionnaire de projet pour garder le cap.'],
      ['Lancement', 'Tout est vérifié avant la mise en ligne. Ensuite, nous le présentons aux bonnes personnes.'],
    ],
    principles: [
      ['Le design compte', 'Il est dans la chaise où vous êtes assis et dans le téléphone que vous tenez. Il peut aussi faire du bien.'],
      ['Partager tôt ses idées', 'Les meilleures naissent quand on s’assoit autour d’une table pour parler.'],
      ['Rester simple', 'Une idée claire, bien réalisée, vaut mieux qu’une idée compliquée.'],
      ['Mondial et local', 'Des spécialistes du monde entier, guidés par une équipe centrale à Montréal.'],
      ['Soigner les détails', 'Un travail net et des contrôles complets, même quand l’échéance approche.'],
      ['Redonner', 'Chaque année, nous offrons des services créatifs à des organismes, dont The World Partnership Golf.'],
    ],
  },
}
