export const site = {
  name: "Axial Nettoyage",
  legalName: "Axial Nettoyage SASU",
  phone: "07 64 00 86 49",
  email: "contact@axialnettoyage.fr",
  address: "48 rue Claude Balbastre, 34070 Montpellier",
  hours: "Lundi au vendredi, 9h–12h et 14h–18h",
  // ‑ = non-breaking hyphen: "week-end" never splits across two lines
  hoursNote: "Interventions tôt le matin, le soir ou le week‑end",
  zone: "Montpellier et tout le département de l’Hérault (34)",
};

// Social media profiles: footer icons ("Suivez-nous") + Google (sameAs)
export const socials = [
  { label: "Facebook", icon: "tabler:brand-facebook", href: "https://www.facebook.com/profile.php?id=61597864670990" },
  { label: "Instagram", icon: "tabler:brand-instagram", href: "https://www.instagram.com/axialnettoyage/" },
  { label: "TikTok", icon: "tabler:brand-tiktok", href: "https://www.tiktok.com/@axialnettoyage" },
];

// Company details for the legal pages (/mentions-legales, /confidentialite).
// From the company's official record (RCS Montpellier, 11/12/2024).
// If a value is ever left empty, the page shows a highlighted
// "à compléter" in its place, so nothing goes live half-written unnoticed.
export const legal = {
  // Share capital, e.g. "1 000 €"
  capital: "500 €",
  // 14 digits, e.g. "123 456 789 00012"
  siret: "938 399 573 00014",
  // e.g. "RCS Montpellier 123 456 789"
  rcs: "RCS Montpellier 938 399 573",
  // Intra-community VAT number, e.g. "FR12 123456789"
  vat: "FR32 938 399 573",
  // Director of publication: the company's legal representative (name)
  director: "M. Nouredine Azahoum",
  // Website host (Cloudflare Pages)
  host: "Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis (cloudflare.com)",
  // Shown at the top of both pages
  updated: "décembre 2026",
};

// Web3Forms access key, shared by the /devis and /contact forms. Created on
// web3forms.com with the address that should RECEIVE the messages. It's
// meant to be public (it can only send to that one address).
// TODO: TEST key (form "Axial – site (test)", sends to the company email).
// Replace it, or change the form's receiving email in the Web3Forms
// dashboard, once the pro email exists.
export const web3formsKey = "40ad777f-99be-4596-a71d-14a83d7a751f";

// Links built from the info above, shared by the header and the footer
// "07 64 00 86 49" -> "tel:+33764008649": tapping it starts a call on a phone
export const phoneHref = "tel:+33" + site.phone.replace(/\s/g, "").slice(1);
// The hours written out in full, for sentences:
// "Lundi au vendredi, 9h–12h et 14h–18h"
// -> "Lundi au vendredi, de 9h à 12h et de 14h à 18h"
const [hoursDays, hoursSlots] = site.hours.split(", ");
export const hoursText =
  hoursDays + ", " +
  hoursSlots
    .split(" et ")
    .map((slot) => { const [start, end] = slot.split("–"); return `de ${start} à ${end}`; })
    .join(" et ");

export const emailHref = "mailto:" + site.email;
// Opens the address in Google Maps (app on phone, website on computer)
export const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(site.address);

// Towns served (zone section + the business card for Google in
// BaseLayout). The first 3 are the main ones the client wants to be found
// for on Google: shown first and in blue. ‑ = non-breaking hyphen.
export const mainTowns = ["Montpellier", "Sète", "Frontignan"];
export const communes = [
  ...mainTowns,
  "Castelnau‑le‑Lez", "Lattes", "Pérols", "Mauguio", "Juvignac",
  "Saint‑Jean‑de‑Védas", "Lunel", "Béziers", "Agde",
  "Pézenas", "Clermont‑l’Hérault", "Lodève", "Ganges",
];

// title + slug: used by the header, the footer and the home page
// description + icon: used by the services section of the home page
// (  = non-breaking space before ":" in French)
export const services = [
  {
    title: "Nettoyage et entretien de bureaux",
    slug: "bureaux",
    icon: "tabler:building",
    description:
      "Bureaux, open spaces et sanitaires, entretenus avant l’arrivée ou après le départ de vos équipes.",
  },
  {
    title: "Nettoyage de cabinets médicaux",
    slug: "cabinets-medicaux",
    icon: "tabler:stethoscope",
    description:
      "Salles d’attente, salles de consultation et sanitaires nettoyés et désinfectés avec rigueur, pour un cabinet sain à chaque consultation.",
  },
  {
    title: "Entretien des parties communes",
    slug: "parties-communes",
    icon: "tabler:stairs",
    description:
      "Halls, escaliers, ascenseurs, couloirs et locaux poubelles, sur un rythme fixe, pour les syndics et gestionnaires.",
  },
  {
    title: "Nettoyage de bâtiments industriels",
    slug: "batiments-industriels",
    icon: "tabler:building-factory-2",
    description:
      "Ateliers, entrepôts et locaux techniques, avec le matériel adapté aux grandes surfaces.",
  },
  {
    title: "Nettoyage de fin de chantier",
    slug: "fin-de-chantier",
    icon: "tabler:helmet",
    description:
      "Remise en état après travaux pour livrer un site propre : poussières, traces, sols et vitrages.",
  },
  {
    title: "Nettoyage de vitres",
    slug: "vitres",
    icon: "tabler:window",
    description:
      "Vitres, surfaces vitrées et menuiseries, en passage régulier ou ponctuel.",
  },
  {
    title: "Gestion des conteneurs à déchets",
    slug: "conteneurs-dechets",
    icon: "tabler:trash",
    description:
      "Nettoyage des conteneurs et des locaux poubelles, pour les copropriétés et les entreprises.",
  },
  {
    title: "Remise en état après travaux ou déménagement",
    slug: "remise-en-etat",
    icon: "tabler:truck-loading",
    description:
      "Après une rénovation ou un déménagement, nous remettons le local en état avant sa remise en service.",
  },
];
