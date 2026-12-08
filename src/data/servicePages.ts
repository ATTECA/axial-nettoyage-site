// Content of the 7 service pages (/services/<slug>), all built from the same
// template: src/pages/services/[slug].astro.
// The keys are the slugs from `services` in site.ts.
// To change a text, edit it here: no need to touch the template.
//
// All 7 pages use the content from the wireframes.
// ‑ (non-breaking hyphen) and   (non-breaking space) keep words together.

export interface ServicePage {
  // Small label above the title
  eyebrow: string;
  // Big title: `title` + `highlight` (gradient word) + optional `titleEnd`
  title: string;
  highlight: string;
  titleEnd?: string;
  intro: string;
  // Google: the page title is "<seoTitle> à Montpellier, Sète,
  // Frontignan | Axial Nettoyage" (short, so it isn't cut in the results)
  seoTitle: string;
  // Meta description for Google (≈ 150 characters)
  seo: string;
  // "Ce que comprend la prestation"
  includedIntro: string;
  included: { icon: string; title: string; text: string }[];
  // "Ce qui se règle avec vous" (intro optional: default sentence otherwise)
  settingsIntro?: string;
  settings: { icon: string; title: string; text: string }[];
  faqIntro: string;
  faq: { q: string; a: string }[];
  // Final call to action: "Un devis pour vos … ?" (text optional)
  ctaTitle: string;
  ctaText?: string;
  // Phones: "Un devis pour" + these words (lime marker stroke behind them)
  ctaShort: string;
}

// Same 3 settings on every page (frequency, hours, contact person),
// with a page-specific first line where useful
const settings = (frequency: string) => [
  { icon: "tabler:calendar-repeat", title: "La fréquence", text: frequency },
  { icon: "tabler:clock", title: "Les horaires", text: "Tôt le matin, en soirée ou le week‑end, hors de vos heures de présence." },
  { icon: "tabler:user-check", title: "Votre interlocuteur", text: "Un responsable dédié qui suit votre contrat dans la durée." },
];

export const servicePages: Record<string, ServicePage> = {
  // From the wireframe
  bureaux: {
    eyebrow: "Nettoyage de bureaux",
    title: "Des bureaux impeccables, ",
    highlight: "sans perturber",
    titleEnd: " vos équipes",
    intro:
      "Axial Nettoyage entretient les bureaux, open spaces et sanitaires des entreprises de Montpellier et de l’Hérault. Nos équipes passent avant l’arrivée de vos collaborateurs ou après leur départ, avec le matériel et les produits adaptés à vos surfaces.",
    seoTitle: "Nettoyage de bureaux",
    seo: "Nettoyage de bureaux à Montpellier, Sète, Frontignan et dans l’Hérault : open spaces, sanitaires, cuisines, hors de vos horaires. Devis gratuit.",
    includedIntro: "Un entretien complet de vos espaces de travail, adapté à leur usage.",
    included: [
      { icon: "tabler:desk", title: "Bureaux et postes de travail", text: "Dépoussiérage des bureaux, du mobilier et des équipements." },
      { icon: "tabler:vacuum-cleaner", title: "Sols", text: "Aspiration et lavage des sols." },
      { icon: "tabler:spray", title: "Sanitaires", text: "Nettoyage et désinfection des sanitaires." },
      { icon: "tabler:tools-kitchen-2", title: "Cuisines et espaces de pause", text: "Plans de travail, électroménager, tables et chaises de la salle de pause." },
      { icon: "tabler:window", title: "Vitres intérieures et cloisons", text: "Vitres, cloisons vitrées et portes vitrées à l’intérieur de vos locaux." },
      { icon: "tabler:trash", title: "Corbeilles et déchets", text: "Vidage des corbeilles et tri des déchets." },
    ],
    settings: settings("Quotidienne, hebdomadaire ou sur mesure."),
    faqIntro: "Ce qu’on nous demande le plus souvent avant de confier l’entretien de ses bureaux.",
    faq: [
      { q: "Combien coûte l’entretien de bureaux ?", a: "Le prix dépend de trois choses : la surface, la fréquence et le niveau de finition demandé. Après une visite de vos locaux, nous vous remettons un devis gratuit et détaillé, sans engagement." },
      { q: "Faut-il que quelqu’un soit présent pendant l’intervention ?", a: "Non. Nous intervenons le plus souvent avant l’ouverture ou après la fermeture de vos bureaux, avec un accès que nous convenons ensemble. Un référent de votre côté reste notre contact." },
      { q: "Apportez-vous le matériel et les produits ?", a: "Oui. Nos équipes viennent avec leur matériel professionnel et les produits adaptés à vos surfaces. Si vous préférez que nous utilisions vos propres produits, c’est possible aussi." },
      { q: "Intervenez-vous sur plusieurs bâtiments du même site ?", a: "Oui. Nous couvrons l’ensemble de votre site, bâtiment par bâtiment, dans un même passage, et nous adaptons le temps d’intervention au nombre de niveaux et de locaux." },
    ],
    ctaTitle: "Un devis pour vos bureaux ?",
    ctaShort: "vos bureaux",
  },

  // Requested by the client (December 2026): the 5 services they listed,
  // with the accent on seriousness, hygiene and quality
  "cabinets-medicaux": {
    eyebrow: "Cabinets médicaux",
    title: "Une hygiène ",
    highlight: "irréprochable",
    titleEnd: " pour votre cabinet médical",
    intro:
      "Axial Nettoyage assure le nettoyage et la désinfection des cabinets médicaux et paramédicaux de Montpellier et de l’Hérault. Des protocoles rigoureux, des produits adaptés et une équipe sérieuse, pour accueillir vos patients dans un cabinet sain et soigné.",
    seoTitle: "Nettoyage de cabinets médicaux",
    seo: "Nettoyage et désinfection de cabinets médicaux à Montpellier, Sète, Frontignan et dans l’Hérault : salles d’attente, sanitaires. Devis gratuit.",
    includedIntro: "Un entretien sérieux, pensé pour les exigences d’hygiène d’un lieu de soins.",
    included: [
      { icon: "tabler:spray", title: "Surfaces", text: "Nettoyage et désinfection des surfaces, du mobilier et des plans de travail." },
      { icon: "tabler:armchair", title: "Salles d’attente et de consultation", text: "Entretien des salles d’attente et des salles de consultation." },
      { icon: "tabler:bucket", title: "Sols et sanitaires", text: "Nettoyage des sols et désinfection des sanitaires." },
      { icon: "tabler:hand-finger", title: "Points de contact", text: "Désinfection des poignées, interrupteurs et autres surfaces que tout le monde touche." },
      { icon: "tabler:calendar-repeat", title: "Entretien régulier", text: "Des passages planifiés, adaptés au rythme de votre cabinet." },
    ],
    settingsIntro: "Un protocole défini ensemble, selon votre cabinet et vos horaires de consultation.",
    settings: settings("Quotidienne, plusieurs fois par semaine ou sur mesure."),
    faqIntro: "Ce qu’on nous demande le plus souvent avant de confier l’entretien d’un cabinet médical.",
    faq: [
      { q: "Utilisez-vous des produits désinfectants ?", a: "Oui. Nous utilisons des produits désinfectants professionnels adaptés aux surfaces d’un cabinet médical, en respectant leur mode d’emploi pour un résultat efficace." },
      { q: "Intervenez-vous en dehors des consultations ?", a: "Oui. Nous passons avant l’ouverture, après la dernière consultation ou à l’heure qui vous convient, pour ne jamais gêner vos patients." },
      { q: "Combien coûte le nettoyage d’un cabinet médical ?", a: "Le prix dépend de la surface, du nombre de salles et de la fréquence. Après une visite de votre cabinet, nous vous remettons un devis gratuit et détaillé, sans engagement." },
      { q: "Travaillez-vous aussi avec les cabinets paramédicaux ?", a: "Oui : kinésithérapeutes, infirmiers, centres de santé… Nous adaptons notre intervention à votre activité et à vos locaux." },
    ],
    ctaTitle: "Un devis pour votre cabinet médical ?",
    ctaShort: "votre cabinet",
    ctaText: "Indiquez la surface, le nombre de salles et la fréquence souhaitée : nous vous proposons un entretien adapté et un prix clair.",
  },

  // From the wireframe
  "parties-communes": {
    eyebrow: "Parties communes",
    title: "Des parties communes ",
    highlight: "propres",
    titleEnd: ", du hall au dernier étage",
    intro:
      "Halls, escaliers, ascenseurs, couloirs et locaux poubelles : nous entretenons les espaces partagés des copropriétés et des immeubles tertiaires de Montpellier et de l’Hérault, pour les syndics et les gestionnaires.",
    seoTitle: "Entretien des parties communes",
    seo: "Entretien des parties communes à Montpellier, Sète, Frontignan et dans l’Hérault : halls, escaliers, ascenseurs. Pour syndics. Devis gratuit.",
    includedIntro: "Chaque passage couvre les mêmes zones, dans le même ordre. Vous savez ce qui a été fait, et où.",
    included: [
      { icon: "tabler:door", title: "Halls et entrées", text: "Sols, tapis et mobilier de l’entrée, pour une première impression nette." },
      { icon: "tabler:stairs", title: "Escaliers et paliers", text: "Marches, rampes et paliers, y compris les recoins que l’on oublie." },
      { icon: "tabler:elevator", title: "Ascenseurs", text: "Cabine, portes et seuils dégraissés et désinfectés." },
      { icon: "tabler:route", title: "Couloirs et circulations", text: "Sols et plinthes, avec le matériel adapté au revêtement." },
      { icon: "tabler:trash", title: "Locaux poubelles", text: "Sols et parois lavés, bacs nettoyés et remis en place." },
      { icon: "tabler:window", title: "Vitres des portes d’entrée", text: "Portes vitrées et vitres du hall, sans traces." },
    ],
    settingsIntro: "Le planning se cale sur la vie de l’immeuble, et un référent unique suit le contrat dans la durée.",
    settings: [
      { icon: "tabler:calendar-repeat", title: "La fréquence", text: "D’un passage par semaine à un entretien quotidien, selon le nombre de logements." },
      { icon: "tabler:clock", title: "Le jour et l’heure", text: "Les passages sont calés sur les heures creuses, sans gêner les résidents." },
      { icon: "tabler:user-check", title: "Le contact côté syndic", text: "Un référent unique, joignable, qui ajuste le planning quand l’immeuble change." },
    ],
    faqIntro: "Ce que nous demandent le plus souvent les syndics et les gestionnaires.",
    faq: [
      { q: "Comment travaillez-vous avec un syndic ?", a: "Nous intervenons sur devis, avec un planning de passages et un référent unique côté Axial." },
      { q: "Qui fournit les produits et le matériel ?", a: "Nos équipes viennent avec leur matériel et des produits adaptés aux revêtements des parties communes. Si le conseil syndical impose une gamme, nous nous y tenons." },
      { q: "Intervenez-vous dans les immeubles occupés ?", a: "Oui, c’est le cas le plus courant. Nous organisons les passages aux heures les plus calmes, sans bloquer la circulation." },
      { q: "Que se passe-t-il en cas d’incident ?", a: "Nous vous prévenons et nous traitons ce qui relève de l’entretien courant. Pour une remise en état plus lourde, nous vous faisons une proposition chiffrée." },
    ],
    ctaTitle: "Un devis pour l’entretien de vos parties communes ?",
    ctaShort: "vos parties communes",
    ctaText: "Indiquez le nombre de bâtiments, de niveaux et de logements. Nous vous proposons un planning de passages et un prix clair.",
  },

  // From the wireframe
  "batiments-industriels": {
    eyebrow: "Nettoyage industriel",
    title: "Des sites de production ",
    highlight: "propres et sûrs",
    intro:
      "Entrepôts, ateliers, locaux techniques et zones de stockage : nous assurons le nettoyage en profondeur des bâtiments industriels de Montpellier et de l’Hérault, avec un matériel adapté aux grandes surfaces.",
    seoTitle: "Nettoyage industriel",
    seo: "Nettoyage industriel à Montpellier, Sète, Frontignan et dans l’Hérault : entrepôts, ateliers, locaux techniques. Devis gratuit.",
    includedIntro: "Un nettoyage adapté aux contraintes des sites industriels.",
    included: [
      { icon: "tabler:building-warehouse", title: "Sols industriels", text: "Lavage mécanisé des grandes surfaces." },
      { icon: "tabler:droplet", title: "Dégraissage", text: "Traces d’huile, de graisse et résidus de production." },
      { icon: "tabler:spray", title: "Locaux sociaux", text: "Vestiaires, sanitaires et salles de pause." },
      { icon: "tabler:settings", title: "Locaux techniques", text: "Dépoussiérage et entretien des espaces annexes." },
      { icon: "tabler:forklift", title: "Zones de stockage", text: "Allées, rayonnages et quais de chargement." },
      { icon: "tabler:tools", title: "Ateliers", text: "Postes de travail et zones de circulation." },
    ],
    settingsIntro: "Sur un site qui tourne, tout se joue sur l’organisation des passages.",
    settings: [
      { icon: "tabler:calendar-repeat", title: "La fréquence", text: "Ponctuelle, périodique ou régulière, selon votre activité." },
      { icon: "tabler:layout-grid", title: "Le découpage du site", text: "Le site est découpé en zones, avec un ordre de passage qui suit vos flux." },
      { icon: "tabler:tool", title: "Le matériel", text: "Autolaveuses, monobrosses et aspirateurs industriels viennent avec nos équipes." },
    ],
    faqIntro: "Ce qu’un responsable de site nous demande avant la visite.",
    faq: [
      { q: "Pouvez-vous intervenir sans arrêter la production ?", a: "Oui, c’est la façon la plus courante de travailler sur un site actif : nous intervenons en horaires décalés ou zone par zone, en coordination avec votre responsable de site." },
      { q: "Travaillez-vous avec vos propres équipements ?", a: "Oui. Autolaveuses, monobrosses, aspirateurs industriels et nettoyeurs haute pression viennent avec nos équipes." },
      { q: "Quels produits utilisez-vous ?", a: "Des produits professionnels adaptés au revêtement et à l’usage de la zone." },
      { q: "Intervenez-vous sur plusieurs bâtiments d’un même site ?", a: "Oui. Nous adaptons l’intervention à l’ensemble de votre site, quel que soit le nombre de bâtiments." },
    ],
    ctaTitle: "Un devis pour votre site industriel ?",
    ctaShort: "votre site industriel",
    ctaText: "Indiquez-nous la surface et le type d’activité : nous vous répondons sous 24 heures ouvrées.",
  },

  // From the wireframe
  "fin-de-chantier": {
    eyebrow: "Fin de chantier",
    title: "Livrez un chantier ",
    highlight: "propre",
    titleEnd: ", sans repasser derrière",
    intro:
      "Poussière de plâtre, résidus de colle, traces de peinture, sols et vitrages : nous remettons le chantier en état avant la réception, pour les entreprises du bâtiment et les maîtres d’ouvrage de l’Hérault.",
    seoTitle: "Nettoyage de fin de chantier",
    seo: "Nettoyage de fin de chantier à Montpellier, Sète, Frontignan et dans l’Hérault : poussières, traces, sols et vitrages avant réception. Devis gratuit.",
    includedIntro: "Ce que les travaux laissent derrière, et ce que notre passage couvre avant la réception.",
    included: [
      { icon: "tabler:wind", title: "Dépoussiérage complet", text: "Sols, murs, plinthes et toutes les surfaces touchées par les travaux." },
      { icon: "tabler:paint", title: "Traces et résidus", text: "Traces de peinture, de colle, de ciment et de mastic sur les surfaces concernées." },
      { icon: "tabler:window", title: "Vitres et menuiseries", text: "Vitres, cadres et rails débarrassés des projections de chantier." },
      { icon: "tabler:vacuum-cleaner", title: "Sols et plinthes", text: "Protections retirées, sols lavés et plinthes dégagées avant la réception." },
      { icon: "tabler:arrows-vertical", title: "Surfaces en hauteur", text: "Poutres, gaines, luminaires et plafonds accessibles, dépoussiérés." },
      { icon: "tabler:hand-finger", title: "Points de contact", text: "Interrupteurs, poignées, rampes et sanitaires nettoyés en dernier passage." },
    ],
    settingsIntro: "Le passage se cale sur le planning du chantier, pas l’inverse.",
    settings: [
      { icon: "tabler:calendar-event", title: "Le bon moment", text: "Avant la réception, ou en plusieurs passages pendant que les corps d’état se succèdent." },
      { icon: "tabler:adjustments-horizontal", title: "Le niveau de finition", text: "Nettoyage de réception, ou remise en état complète avant livraison au client final." },
      { icon: "tabler:key", title: "L’accès et l’organisation", text: "Accès au chantier, points d’eau et points de rassemblement des résidus : tout se cale avant le passage." },
    ],
    faqIntro: "Ce qui bloque le plus souvent un nettoyage de fin de chantier.",
    faq: [
      { q: "Intervenez-vous avant ou après la réception ?", a: "Les deux sont possibles. Le cas le plus fréquent est un passage complet juste avant la réception, et un second si des reprises ont eu lieu ensuite." },
      { q: "Faut-il un accès à l’eau et à l’électricité ?", a: "C’est préférable pour les sols et les vitres. Si le chantier n’est pas encore raccordé, signalez-le-nous lors de la demande de devis : nous verrons ensemble les solutions possibles." },
      { q: "En combien de temps un chantier est-il nettoyé ?", a: "Cela dépend de la surface, du nombre de niveaux et de l’état du chantier. Nous estimons le temps nécessaire après avoir vu le site, et nous intervenons dans des délais courts pour respecter votre date de réception." },
      { q: "Gérez-vous l’évacuation des déchets de chantier ?", a: "Nous évacuons les déchets légers issus du nettoyage. Les gros déchets de construction restent à la charge des entreprises du chantier." },
    ],
    ctaTitle: "Un devis pour la remise en état de votre chantier ?",
    ctaShort: "votre chantier",
    ctaText: "Surface, nombre de niveaux, date de réception : donnez-nous ces éléments et nous vous confirmerons le passage.",
  },

  // From the wireframe
  vitres: {
    eyebrow: "Nettoyage de vitres",
    title: "Des vitres ",
    highlight: "nettes",
    titleEnd: ", pour des locaux qui donnent envie d’entrer",
    intro:
      "Vitres intérieures et extérieures, baies vitrées, verrières et cloisons : nous entretenons les surfaces vitrées de vos locaux, sans traces ni coulures.",
    seoTitle: "Nettoyage de vitres",
    seo: "Nettoyage de vitres à Montpellier, Sète, Frontignan et dans l’Hérault : vitres, baies vitrées, verrières, sans traces. Devis gratuit.",
    includedIntro: "Ce que nous nettoyons sur vos surfaces vitrées, au-delà de la vitre elle-même.",
    included: [
      { icon: "tabler:window", title: "Vitres intérieures et extérieures", text: "Les deux faces des vitres accessibles, intérieur et extérieur." },
      { icon: "tabler:door", title: "Baies et portes vitrées", text: "Baies vitrées, portes d’entrée et vitrines d’accueil, sans traces ni coulures." },
      { icon: "tabler:layout-grid", title: "Verrières et cloisons", text: "Cloisons vitrées des bureaux et verrières accessibles en hauteur." },
      { icon: "tabler:spray", title: "Traces et résidus", text: "Traces de doigts, résidus d’aérosols et coulures retirés des surfaces concernées." },
      { icon: "tabler:border-outer", title: "Cadres et rails", text: "Cadres, rails et joints débarrassés de la poussière et des résidus." },
      { icon: "tabler:hand-finger", title: "Points de contact", text: "Poignées, boutons d’ascenseur et interphones : les surfaces que tout le monde touche." },
    ],
    settingsIntro: "Trois points à définir ensemble, selon vos locaux.",
    settings: [
      { icon: "tabler:arrows-left-right", title: "Intérieur ou extérieur", text: "Un passage intérieur seul, ou les deux faces lorsque l’accès extérieur est possible et sûr." },
      { icon: "tabler:arrows-vertical", title: "La hauteur atteignable", text: "Nous vous disons ce qui est atteignable sans nacelle, et ce qui ne peut pas l’être." },
      { icon: "tabler:calendar-repeat", title: "La fréquence", text: "Mensuelle, trimestrielle ou selon vos contraintes d’accès et d’usage." },
    ],
    faqIntro: "Les limites de hauteur et d’accès, dites franchement.",
    faq: [
      { q: "Jusqu’à quelle hauteur intervenez-vous ?", a: "Nous nettoyons les vitres accessibles depuis le sol ou avec nos équipements. Pour les hauteurs plus importantes, nous vous indiquons clairement au devis ce qui est réalisable." },
      { q: "Nettoyez-vous aussi l’extérieur des vitres ?", a: "Oui, lorsque l’accès extérieur est possible et sûr, en rez-de-chaussée et sur les façades accessibles. Pour les étages élevés, l’intervention dépend des équipements disponibles sur place." },
      { q: "Faut-il être présent pendant le nettoyage ?", a: "Non. Nous pouvons intervenir tôt le matin, le soir ou le week‑end, et vous n’avez rien à préparer de votre côté." },
      { q: "Les vitrines d’entrée sont-elles incluses ?", a: "Oui, elles font partie des surfaces vitrées traitées lorsque vous les avez incluses dans la prestation. Nous le confirmons au devis." },
    ],
    ctaTitle: "Un devis pour vos surfaces vitrées ?",
    ctaShort: "vos surfaces vitrées",
    ctaText: "Indiquez la surface vitrée, le nombre de niveaux et la fréquence souhaitée. Nous vous confirmerons ce qui est atteignable avant de donner un prix.",
  },

  // From the wireframe
  "conteneurs-dechets": {
    eyebrow: "Conteneurs à déchets",
    title: "Vos poubelles sorties, rentrées et ",
    highlight: "propres",
    titleEnd: ", sans y penser",
    intro:
      "Sortie et rentrée des bacs selon le calendrier de collecte, nettoyage des conteneurs et des locaux poubelles : nous prenons en charge la gestion des déchets de votre immeuble, à Montpellier et dans tout l’Hérault.",
    seoTitle: "Nettoyage de conteneurs à déchets",
    seo: "Gestion des conteneurs à déchets à Montpellier, Sète, Frontignan et dans l’Hérault : sortie des bacs, lavage, locaux poubelles. Devis gratuit.",
    includedIntro: "Tout ce qu’il faut pour que vos bacs soient au bon endroit, au bon moment, et propres.",
    included: [
      { icon: "tabler:trash", title: "Sortie des bacs", text: "Les conteneurs sortis la veille ou le matin de la collecte, selon le calendrier de votre commune." },
      { icon: "tabler:arrow-back-up", title: "Rentrée des bacs", text: "Les conteneurs rentrés après le passage des éboueurs, pour libérer le trottoir." },
      { icon: "tabler:droplet", title: "Lavage des bacs", text: "Bacs et conteneurs lavés et désinfectés, là où l’odeur s’installe en premier." },
      { icon: "tabler:wall", title: "Sols et parois", text: "Sols dégraissés et parois lavées dans le local poubelle." },
      { icon: "tabler:hand-finger", title: "Portes et points de contact", text: "Portes, poignées et interrupteurs du local nettoyés." },
      { icon: "tabler:home", title: "Les abords", text: "Les abords du local dégagés et nettoyés." },
    ],
    settingsIntro: "Tout se joue sur un détail : passer après la collecte, jamais avant.",
    settings: [
      { icon: "tabler:calendar-event", title: "Le calendrier de collecte", text: "Sortie et rentrée calées sur les jours de passage de votre commune." },
      { icon: "tabler:building", title: "Le nombre de bacs et de locaux", text: "Pour un bâtiment ou l’ensemble de votre patrimoine." },
      { icon: "tabler:user-check", title: "Votre interlocuteur", text: "Un responsable dédié, joignable par le syndic ou le gestionnaire." },
    ],
    faqIntro: "Odeurs, fréquence et collecte : les trois questions qui reviennent.",
    faq: [
      { q: "À quelle fréquence faut-il nettoyer un local poubelle ?", a: "Cela dépend du nombre de bacs et du type de déchets. Nous définissons ensemble le rythme adapté lors du devis." },
      { q: "D’où viennent les odeurs ?", a: "Le plus souvent des bacs eux-mêmes et des résidus restés au sol. Laver les bacs et dégraisser les sols traite la cause, pas seulement ce que l’on sent en entrant." },
      { q: "Vous occupez-vous de sortir et rentrer les poubelles ?", a: "Oui. Nous sortons et rentrons les bacs selon le calendrier de collecte de votre commune, pour que vous n’ayez plus à y penser." },
      { q: "Pouvez-vous intervenir dans un immeuble occupé ?", a: "Oui. Nous privilégions les créneaux en dehors des heures de passage habituelles des résidents." },
    ],
    ctaTitle: "Un devis pour vos locaux poubelles ?",
    ctaShort: "vos locaux poubelles",
    ctaText: "Nombre de bacs, nombre de locaux et rythme de collecte : donnez-nous ces éléments et nous vous proposerons un passage régulier.",
  },

  // From the wireframe
  "remise-en-etat": {
    eyebrow: "Remise en état",
    title: "Remettre un local ",
    highlight: "en état",
    titleEnd: ", avant de le rouvrir ou de le rendre",
    intro:
      "Après une rénovation, un changement d’activité ou un déménagement : dépoussiérage, sols, sanitaires et vitres, pour les entreprises, les agences immobilières, les gestionnaires et les bailleurs de l’Hérault.",
    seoTitle: "Remise en état de locaux",
    seo: "Remise en état de locaux à Montpellier, Sète, Frontignan et dans l’Hérault, après travaux ou déménagement. Devis gratuit.",
    includedIntro: "Un nettoyage complet pour rendre vos locaux prêts à être occupés.",
    included: [
      { icon: "tabler:wind", title: "Dépoussiérage", text: "Sols et surfaces dépoussiérés, y compris ceux que les travaux ont épargnés." },
      { icon: "tabler:vacuum-cleaner", title: "Sols", text: "Protections retirées, sols lavés et dégraissés." },
      { icon: "tabler:paint", title: "Traces", text: "Traces de peinture, de colle et de ciment sur les surfaces concernées." },
      { icon: "tabler:spray", title: "Sanitaires", text: "Sanitaires, faïences et robinetterie nettoyés et désodorisés." },
      { icon: "tabler:window", title: "Vitres", text: "Vitres intérieures et extérieures accessibles, et cloisons vitrées." },
      { icon: "tabler:tools-kitchen-2", title: "Cuisines et placards", text: "Plans de travail, électroménager, placards et rangements nettoyés intérieur et extérieur." },
    ],
    settingsIntro: "Ici, c’est la date qui commande tout le reste.",
    settings: [
      { icon: "tabler:calendar-check", title: "La date et la visite préalable", text: "La remise en état se cale avant la remise des clés, la réouverture ou l’emménagement. Un passage sur place permet de confirmer le temps nécessaire." },
      { icon: "tabler:adjustments-horizontal", title: "Le niveau de finition", text: "Nettoyage standard, ou remise à neuf complète avant une nouvelle activité." },
      { icon: "tabler:ruler-measure", title: "Le périmètre", text: "Les pièces et surfaces à traiter, définies ensemble lors de la visite." },
    ],
    faqIntro: "Distinguer les prestations voisines, et savoir à quoi vous vous engagez.",
    faq: [
      { q: "Quelle différence avec le nettoyage de fin de chantier ?", a: "La fin de chantier suit des travaux et précède une réception. La remise en état concerne un local qui a vécu : rénovation, changement d’activité, remise en location. Quand les deux se confondent, nous les traitons en une seule intervention." },
      { q: "Pouvez-vous intervenir à une date précise ?", a: "Oui, lorsque l’intervention est réservée à l’avance. Indiquez-nous votre date limite et nous organisons le passage en conséquence." },
      { q: "Faut-il libérer les lieux ?", a: "C’est préférable pour un résultat complet. Si le local est encore partiellement occupé, dites-le-nous : nous adapterons l’organisation de l’intervention." },
      { q: "Le devis est-il gratuit ?", a: "Oui, gratuit et sans engagement. Nous passons sur place si nécessaire pour évaluer la surface et le temps d’intervention." },
    ],
    ctaTitle: "Un devis pour la remise en état de votre local ?",
    ctaShort: "votre local",
    ctaText: "État du lieu, surface et date limite : indiquez-nous ces éléments et nous vous proposerons une date de passage.",
  },
};
