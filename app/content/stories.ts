// The case studies. Each story is a list of sections; mix, reorder or repeat them freely.
// Facts come from Group JKC's own project pages. Do not add results or numbers that the client has not confirmed.
import type { Locale } from './site'

type Tone = 'own' | 'dark' | 'light' | 'red'
export type Section = { tone?: Tone } & (
  | { type: 'text'; title: string; body: string; more?: string }
  | { type: 'picture'; img: string; note?: string }
  | { type: 'pair'; left: string; right: string; title: string; body: string }
  | { type: 'numbers'; items: { n: number; suffix?: string; label: string }[] }
  | { type: 'chapters'; title: string; img: string; items: [title: string, text: string][] }
  | { type: 'rail'; title: string; body: string; items: { art: 'fire' | 'tornado' | 'quake' | 'hurricane'; label: string }[] }
  | { type: 'quote'; words: string; who: string; role: string }
  | { type: 'brochure'; title: string; body: string; cover: string; img: string; inside: [string, string] }
  | { type: 'browser'; kind: 'site' | 'shop'; url: string; title: string; body: string; name: string; menu: string[]; img: string; head: string }
  | { type: 'icons'; title: string; body: string; items: { icon: 'navigation' | 'ocean' | 'coast' | 'crowd'; label: string }[] }
  | { type: 'grid'; title: string; body: string }
  | { type: 'words'; items: string[] }
  | { type: 'posters'; title: string; body: string; event: string; items: { art: 'talent' | 'film' | 'gallery'; label: string }[] }
  | { type: 'swatches'; title: string; body: string; items: { tone: 'gold' | 'silver' | 'platinum' | 'gem' | 'pearl'; label: string }[] }
  | { type: 'reveal'; img: string; title: string }
)

export const stories: Record<Locale, Record<string, Section[]>> = {
  en: {
    focus: [
      { type: 'text', title: 'The brief', body: 'Bring the Focus USA brand up to date for an audience that keeps changing, help it raise funds, and stay true to why it exists.', more: 'Focus was founded in 1995 and is an affiliate of the Aga Khan Development Network. It brings aid after a disaster, stays through the recovery, and helps vulnerable communities, including in the United States, get ready for the next one.' },
      { type: 'picture', img: 'focus-2' },
      { type: 'chapters', tone: 'dark', title: 'From audit to everyday use', img: 'focus-3', items: [
        ['Communication audit', 'We began with what was already there: how Focus spoke, where, and to whom.'],
        ['Communication strategy', 'The audit became a plan that ties every message to the mission and to fundraising.'],
        ['Brand identity', 'A renewed identity and color palette give every piece the same voice, from a flyer to a screen.'],
        ['Website, social and newsletters', 'The identity then moved into the places where supporters meet Focus most often.'],
      ] },
      { type: 'rail', title: 'Ready before it happens', body: 'A series of disaster preparedness videos and public service announcements, each about one kind of emergency.', items: [
        { art: 'fire', label: 'Wildfire' }, { art: 'tornado', label: 'Tornado' }, { art: 'quake', label: 'Earthquake' }, { art: 'hurricane', label: 'Hurricane' },
      ] },
      { type: 'quote', tone: 'red', words: 'Our design and communication standards advanced manyfold.', who: 'Sul Paperwalla', role: 'Volunteer board member, Focus USA' },
      { type: 'pair', left: 'focus', right: 'focus-3', title: 'One system, many hands', body: 'Staff and volunteers use the brand every day, so it had to be easy to understand and simple to apply.' },
    ],
    polykar: [
      { type: 'text', title: 'The brief', body: 'Show donors what their support is worth, in a brochure that works just as well in the hand as on a screen.', more: 'Polykar has backed community projects around the world for decades. The foundation gives that work a name of its own, and the brochure is part of how it raises funds.' },
      { type: 'numbers', tone: 'light', items: [{ n: 30, suffix: '+', label: 'years of support for community projects' }, { n: 4, label: 'pieces: identity, website, print brochure and e-brochure' }] },
      { type: 'brochure', title: 'A story that unfolds', body: 'The print brochure explains where support goes and why it matters. The e-brochure brings the same story to the screen.', cover: 'La Fondation Polykar', img: 'polykar-3', inside: ['Where support goes', 'Why it matters'] },
      { type: 'picture', img: 'polykar-2' },
      { type: 'chapters', tone: 'light', title: 'One identity, four places', img: 'polykar', items: [
        ['Identity', 'A name and a look that belong to the foundation itself.'],
        ['Stationery', 'Letters and cards that carry the identity into everyday contact with partners and donors.'],
        ['Brochure', 'One story in two formats, printed and digital, made for conversations about giving.'],
        ['Website', 'A home for the foundation where the same story is open to everyone.'],
      ] },
      { type: 'browser', kind: 'site', url: 'La Fondation Polykar', title: 'The story, online', body: 'A place where anyone can find the foundation, see what it supports and learn how to help.', name: 'La Fondation Polykar', menu: ['Foundation', 'Projects', 'Give'], img: 'polykar-2', head: 'What support makes possible' },
    ],
    jubilee: [
      { type: 'text', title: 'The brief', body: 'Give a brand new arts program its identity, launch it to the world, and make the festival exciting to walk into.', more: 'Jubilee Arts celebrates the artistic skills and cultural traditions of communities around the globe. The International Arts Festival in Lisbon was its very first event.' },
      { type: 'numbers', tone: 'dark', items: [{ n: 10000, label: 'artists' }, { n: 49, label: 'countries' }, { n: 14, label: 'categories' }] },
      { type: 'words', tone: 'red', items: ['Painting', 'Architecture', 'Filmmaking', 'Dance', 'Music'] },
      { type: 'posters', title: 'Three events, one festival', body: 'Each main event needed its own voice and its own materials, and all three had to read as one festival.', event: 'International Arts Festival', items: [{ art: 'talent', label: 'Talent Showcase' }, { art: 'film', label: 'Film Festival' }, { art: 'gallery', label: 'Art Gallery' }] },
      { type: 'picture', img: 'jubilee-2' },
      { type: 'chapters', tone: 'dark', title: 'Made between time zones', img: 'jubilee-3', items: [
        ['Beside the main logo', 'The festival identity was made to sit next to the Jubilee Arts logo, so the two always read together.'],
        ['A launch for the whole world', 'The first campaign introduced Jubilee Arts to a global audience, online and in print.'],
        ['On the ground in Lisbon', 'We worked with a global communications team, the marketing team in Lisbon, and suppliers in and around the city.'],
      ] },
      { type: 'pair', left: 'jubilee-3', right: 'jubilee', title: 'From screen to street', body: 'Posters, event materials and social media were made together, to give visitors an exciting experience from the first post to the last room.' },
    ],
    slgo: [
      { type: 'text', title: 'The brief', body: 'Many organizations study the St. Lawrence all the time. Make everything they know visible in one place.', more: 'The observatory was created in 2005 by government, academic and community organizations. It describes itself as the first integrated ocean observing system in Canada, and it shares data that helps protect the river over the long term.' },
      { type: 'icons', tone: 'light', title: 'It starts with an O', body: 'The observatory sorts its information into four categories. We built an icon for each one from the letter O in the logo.', items: [{ icon: 'navigation', label: 'Navigation' }, { icon: 'ocean', label: 'Oceanography' }, { icon: 'coast', label: 'Coastal uses' }, { icon: 'crowd', label: 'Crowdsourcing' }] },
      { type: 'grid', title: 'A grid over the river', body: 'The main visual lays a net of data over the St. Lawrence. Where the lines cross, organizations meet. Move over it to see it react.' },
      { type: 'picture', img: 'slgo-2' },
      { type: 'numbers', tone: 'red', items: [{ n: 500, suffix: '+', label: 'pages' }, { n: 2, label: 'languages, English and French' }, { n: 4, label: 'categories of data' }] },
      { type: 'chapters', title: 'Deep, but never lost', img: 'slgo-3', items: [
        ['A menu for a deep site', 'With so many levels, the standard menu was not enough. We customized it so people can always find the way down and back.'],
        ['Written to be read', 'Pages were shaped so that partners and the public can take in complex content with ease.'],
        ['Easy to keep current', 'The site runs on Drupal and works on every screen, and the observatory’s team can update it themselves.'],
      ] },
      { type: 'browser', tone: 'light', kind: 'site', url: 'ogsl.ca', title: 'Four doors into the data', body: 'The four categories shape the site, so visitors begin with what they need and go deeper from there.', name: 'SLGO', menu: ['Navigation', 'Oceanography', 'Coastal uses', 'Crowdsourcing'], img: 'slgo-2', head: 'The river, live' },
    ],
    serafino: [
      { type: 'text', title: 'The brief', body: 'Redesign the website of a fine jewelry studio, and add a shop where each piece can hold the room by itself.', more: 'Serafino opened in Montreal in 1999. The studio makes original, custom and collected jewelry.' },
      { type: 'reveal', img: 'serafino-2', title: 'One piece at a time' },
      { type: 'swatches', tone: 'dark', title: 'Made from', body: 'The studio works in precious metals, set with fine gems or pearls.', items: [{ tone: 'gold', label: 'Gold' }, { tone: 'silver', label: 'Silver' }, { tone: 'platinum', label: 'Platinum' }, { tone: 'gem', label: 'Fine gems' }, { tone: 'pearl', label: 'Pearls' }] },
      { type: 'browser', tone: 'light', kind: 'shop', url: 'serafino.ca', title: 'A shop with room to breathe', body: 'Every piece gets a space of its own, with nothing beside it competing for attention.', name: 'Serafino', menu: ['Rings', 'Necklaces', 'Custom'], img: 'serafino', head: 'The collection' },
      { type: 'pair', left: 'serafino-3', right: 'serafino', title: 'Seen on people', body: 'Jewelry changes when somebody wears it. So the site keeps a separate space for photographs of women wearing the pieces.' },
      { type: 'picture', img: 'serafino-2' },
    ],
  },
  fr: {
    focus: [
      { type: 'text', title: 'Le mandat', body: 'Actualiser la marque Focus USA pour un public qui change sans cesse, soutenir ses collectes de fonds et rester fidèle à sa raison d’être.', more: 'Fondé en 1995, Focus est affilié au Réseau Aga Khan de développement. L’organisme apporte de l’aide après une catastrophe, reste présent pendant le rétablissement et aide les communautés vulnérables, y compris aux États-Unis, à se préparer à la suivante.' },
      { type: 'picture', img: 'focus-2' },
      { type: 'chapters', tone: 'dark', title: 'De l’audit au quotidien', img: 'focus-3', items: [
        ['Audit de communication', 'Nous avons commencé par l’existant : comment Focus s’exprimait, où et à qui.'],
        ['Stratégie de communication', 'L’audit est devenu un plan qui relie chaque message à la mission et aux collectes de fonds.'],
        ['Identité de marque', 'Une identité et une palette renouvelées donnent la même voix à chaque pièce, du dépliant à l’écran.'],
        ['Site, réseaux sociaux et infolettres', 'L’identité a ensuite rejoint les lieux où les donateurs croisent Focus le plus souvent.'],
      ] },
      { type: 'rail', title: 'Prêts avant qu’il ne soit trop tard', body: 'Une série de vidéos de prévention et de messages d’intérêt public, chacun consacré à un type d’urgence.', items: [
        { art: 'fire', label: 'Feu de forêt' }, { art: 'tornado', label: 'Tornade' }, { art: 'quake', label: 'Séisme' }, { art: 'hurricane', label: 'Ouragan' },
      ] },
      { type: 'quote', tone: 'red', words: 'La qualité de notre design et de nos communications a fait un bond énorme.', who: 'Sul Paperwalla', role: 'Membre bénévole du conseil, Focus USA. Traduit de l’anglais.' },
      { type: 'pair', left: 'focus', right: 'focus-3', title: 'Un système, plusieurs mains', body: 'Le personnel et les bénévoles utilisent la marque chaque jour. Elle devait donc être facile à comprendre et simple à appliquer.' },
    ],
    polykar: [
      { type: 'text', title: 'Le mandat', body: 'Montrer aux donateurs la valeur de leur soutien, dans une brochure aussi efficace en main qu’à l’écran.', more: 'Polykar appuie des projets communautaires partout dans le monde depuis des décennies. La fondation donne à ce travail un nom bien à lui, et la brochure fait partie de sa stratégie de collecte de fonds.' },
      { type: 'numbers', tone: 'light', items: [{ n: 30, suffix: '+', label: 'ans de soutien à des projets communautaires' }, { n: 4, label: 'pièces : identité, site, brochure imprimée et brochure numérique' }] },
      { type: 'brochure', title: 'Une histoire qui se déplie', body: 'La brochure imprimée explique où va le soutien et pourquoi il compte. La version numérique raconte la même histoire à l’écran.', cover: 'La Fondation Polykar', img: 'polykar-3', inside: ['Où va le soutien', 'Pourquoi il compte'] },
      { type: 'picture', img: 'polykar-2' },
      { type: 'chapters', tone: 'light', title: 'Une identité, quatre endroits', img: 'polykar', items: [
        ['Identité', 'Un nom et un style qui appartiennent à la fondation.'],
        ['Papeterie', 'Des lettres et des cartes qui portent l’identité dans les échanges quotidiens avec les partenaires et les donateurs.'],
        ['Brochure', 'Une seule histoire en deux formats, imprimé et numérique, pour parler du don.'],
        ['Site web', 'Une adresse pour la fondation, où la même histoire est ouverte à tous.'],
      ] },
      { type: 'browser', kind: 'site', url: 'La Fondation Polykar', title: 'L’histoire, en ligne', body: 'Un endroit où chacun peut découvrir la fondation, voir ce qu’elle soutient et apprendre comment aider.', name: 'La Fondation Polykar', menu: ['Fondation', 'Projets', 'Donner'], img: 'polykar-2', head: 'Ce que le soutien rend possible' },
    ],
    jubilee: [
      { type: 'text', title: 'Le mandat', body: 'Donner une identité à un tout nouveau programme artistique, le lancer dans le monde et créer un festival où l’on a envie d’entrer.', more: 'Jubilee Arts célèbre les talents artistiques et les traditions culturelles de communautés du monde entier. L’International Arts Festival de Lisbonne en a été le tout premier événement.' },
      { type: 'numbers', tone: 'dark', items: [{ n: 10000, label: 'artistes' }, { n: 49, label: 'pays' }, { n: 14, label: 'catégories' }] },
      { type: 'words', tone: 'red', items: ['Peinture', 'Architecture', 'Cinéma', 'Danse', 'Musique'] },
      { type: 'posters', title: 'Trois événements, un festival', body: 'Chaque grand événement avait besoin de sa voix et de ses supports, et les trois devaient former un seul festival.', event: 'International Arts Festival', items: [{ art: 'talent', label: 'Concours de talents' }, { art: 'film', label: 'Festival de films' }, { art: 'gallery', label: 'Galerie d’art' }] },
      { type: 'picture', img: 'jubilee-2' },
      { type: 'chapters', tone: 'dark', title: 'Créé entre les fuseaux horaires', img: 'jubilee-3', items: [
        ['À côté du logo principal', 'L’identité du festival a été conçue pour accompagner le logo de Jubilee Arts, pour que les deux se lisent toujours ensemble.'],
        ['Un lancement mondial', 'La première campagne a présenté Jubilee Arts à un public international, en ligne et sur papier.'],
        ['Sur place à Lisbonne', 'Nous avons travaillé avec une équipe de communication mondiale, l’équipe marketing de Lisbonne et des fournisseurs de la région.'],
      ] },
      { type: 'pair', left: 'jubilee-3', right: 'jubilee', title: 'De l’écran à la rue', body: 'Affiches, supports d’événement et réseaux sociaux ont été créés ensemble, pour offrir aux visiteurs une belle expérience du premier message à la dernière salle.' },
    ],
    slgo: [
      { type: 'text', title: 'Le mandat', body: 'De nombreuses organisations étudient le Saint-Laurent en permanence. Il fallait rendre leur savoir visible en un seul endroit.', more: 'L’observatoire a été créé en 2005 par des organismes gouvernementaux, universitaires et communautaires. Il se présente comme le premier système intégré d’observation océanique au Canada et partage des données qui aident à protéger le fleuve à long terme.' },
      { type: 'icons', tone: 'light', title: 'Tout part d’un O', body: 'L’observatoire classe ses informations en quatre catégories. Nous avons dessiné une icône pour chacune à partir de la lettre O du logo.', items: [{ icon: 'navigation', label: 'Navigation' }, { icon: 'ocean', label: 'Océanographie' }, { icon: 'coast', label: 'Usages côtiers' }, { icon: 'crowd', label: 'Données citoyennes' }] },
      { type: 'grid', title: 'Une grille sur le fleuve', body: 'Le visuel principal pose un filet de données sur le Saint-Laurent. Là où les lignes se croisent, les organisations se rencontrent. Passez dessus pour le voir réagir.' },
      { type: 'picture', img: 'slgo-2' },
      { type: 'numbers', tone: 'red', items: [{ n: 500, suffix: '+', label: 'pages' }, { n: 2, label: 'langues, le français et l’anglais' }, { n: 4, label: 'catégories de données' }] },
      { type: 'chapters', title: 'Profond, sans se perdre', img: 'slgo-3', items: [
        ['Un menu pour un site profond', 'Avec autant de niveaux, le menu standard ne suffisait pas. Nous l’avons adapté pour que chacun puisse descendre et remonter facilement.'],
        ['Écrit pour être lu', 'Les pages ont été pensées pour que les partenaires et le public comprennent facilement des contenus complexes.'],
        ['Facile à tenir à jour', 'Le site fonctionne avec Drupal et s’adapte à tous les écrans, et l’équipe de l’observatoire peut le modifier elle-même.'],
      ] },
      { type: 'browser', tone: 'light', kind: 'site', url: 'ogsl.ca', title: 'Quatre portes vers les données', body: 'Les quatre catégories structurent le site. On commence par ce que l’on cherche, puis on va plus loin.', name: 'OGSL', menu: ['Navigation', 'Océanographie', 'Usages côtiers', 'Données citoyennes'], img: 'slgo-2', head: 'Le fleuve, en direct' },
    ],
    serafino: [
      { type: 'text', title: 'Le mandat', body: 'Repenser le site d’un studio de joaillerie et y ajouter une boutique où chaque pièce peut occuper toute la place.', more: 'Serafino a ouvert à Montréal en 1999. Le studio propose des bijoux originaux, sur mesure et de collection.' },
      { type: 'reveal', img: 'serafino-2', title: 'Une pièce à la fois' },
      { type: 'swatches', tone: 'dark', title: 'Les matières', body: 'Le studio travaille les métaux précieux, sertis de pierres fines ou de perles.', items: [{ tone: 'gold', label: 'Or' }, { tone: 'silver', label: 'Argent' }, { tone: 'platinum', label: 'Platine' }, { tone: 'gem', label: 'Pierres fines' }, { tone: 'pearl', label: 'Perles' }] },
      { type: 'browser', tone: 'light', kind: 'shop', url: 'serafino.ca', title: 'Une boutique qui respire', body: 'Chaque pièce a son propre espace, sans rien à côté pour détourner le regard.', name: 'Serafino', menu: ['Bagues', 'Colliers', 'Sur mesure'], img: 'serafino', head: 'La collection' },
      { type: 'pair', left: 'serafino-3', right: 'serafino', title: 'Vus sur des personnes', body: 'Un bijou change quand quelqu’un le porte. Le site garde donc un espace à part pour des photos de femmes qui portent les pièces.' },
      { type: 'picture', img: 'serafino-2' },
    ],
  },
}
