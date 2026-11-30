import { missionScreens } from "./site-language";

export const gallerySections = [
  {
    id: "profil",
    title: "Profil",
    teaser: "Quatre ans chez Oracle à Genève, entre cloud et transmission.",
    action: "Découvrir le parcours",
  },
  {
    id: "experiences",
    title: "Expériences",
    teaser:
      "Plus de 10 ans dans l’IT, du développement logiciel aux infrastructures Linux et cloud.",
    action: "Explorer les missions",
  },
  {
    id: "prestations",
    title: "Prestations",
    teaser: "Infrastructure reproductible, déploiements fiables et plateformes Kubernetes.",
    action: "Voir les interventions",
  },
  {
    id: "methode",
    title: "Méthode",
    teaser: "Du premier diagnostic au transfert de compétences, en quatre étapes.",
    action: "Parcourir les étapes",
  },
  {
    id: "contact",
    title: "Contact",
    teaser: "Un projet cloud en vue ? Un échange direct avec Badis.",
    action: "Prendre contact",
  },
] as const;

export type GallerySection = (typeof gallerySections)[number]["id"];

export function galleryDestination(hash: string): { id: GallerySection; mission: number } | null {
  const section = gallerySections.find(({ id }) => hash === "#" + id);
  if (section) return { id: section.id, mission: 0 };
  const index = missionScreens.findIndex((_, i) => hash === "#mission-" + (i + 1));
  return index >= 0 ? { id: "experiences", mission: index } : null;
}
