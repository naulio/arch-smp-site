/**
 * ============================================================
 *  CHRONIQUES — le lore de la Saison 1
 * ============================================================
 *
 *  Tire de la bible narrative du projet (questbook/design/03-lore.md).
 *  Rien n'est invente ici : le monde, les noms et le dispositif
 *  viennent du dossier d'ecriture de la saison.
 *
 *  REGLE RESPECTEE : la bible marque explicitement certaines
 *  reponses comme « a ne jamais dire au joueur avant l'heure ».
 *  Les trois questions du mystere sont donc posees, jamais
 *  resolues. Le site donne envie, il ne divulgache pas.
 *
 *  Ajouter un chapitre ici suffit a l'ajouter au livre : la
 *  hauteur de la section et la progression s'adaptent seules.
 */

export type ChapitreLore = {
  numero: string;
  titre: string;
  texte: string;
  /** Annotation en marge, dans la voix de Sireth. Facultative. */
  note?: string;
};

export const chapitresLore: ChapitreLore[] = [
  {
    numero: 'Cahier I',
    titre: 'Vous n’êtes pas nés ici',
    texte:
      "Vous vous réveillez au pied d’une Arche. Deux montants de pierre hauts comme une tour, usés, couverts de symboles — et éteints. Vous êtes passés à travers. Elle s’est refermée derrière vous.",
    note: "Personne ici ne vous croira. Inutile d’insister.",
  },
  {
    numero: 'Cahier II',
    titre: 'Aldemar',
    texte:
      "Le monde s’appelle Aldemar. Il est vaste, sauvage, et il est plein de ruines. Des routes qui ne mènent plus nulle part, des tours vides, des villages dont personne ne se souvient du nom.",
  },
  {
    numero: 'Cahier III',
    titre: 'Le carnet',
    texte:
      "Sur le sol, près de l’Arche, il y a un corps. Il tient un carnet. Il appartenait à Sireth Val, Arpenteuse de deuxième cercle, morte ici il y a longtemps.",
    note: "Ses annotations sont parfois raturées. Parfois fausses. Elle s’est trompée sur certaines choses — vous le découvrirez.",
  },
  {
    numero: 'Cahier IV',
    titre: 'Le Réseau',
    texte:
      "Aldemar était unifiée. Des centaines d’Arches reliaient les régions, et les Arpenteurs les ont bâties, cartographiées, entretenues. Puis, il y a deux siècles, tout s’est éteint en une nuit.",
    note: "Ils appellent ça l’Extinction. Personne n’a jamais expliqué pourquoi.",
  },
  {
    numero: 'Cahier V',
    titre: 'Ce qui reste dans les ruines',
    texte:
      "Quelque chose hante encore les lieux où le Réseau passait. Les survivants les appellent les Cendrés et évitent d’en parler après la tombée du jour. La Guilde continue d’émettre des contrats pour un Réseau qui n’existe plus.",
  },
  {
    numero: 'Cahier VI',
    titre: 'Trois questions',
    texte:
      "Qu’est-ce qui alimentait les Arches. Qu’est-ce qui a éteint le Réseau. Et surtout : peut-on le rallumer — et faut-il le faire.",
    note: "La saison répond aux deux premières. La troisième, c’est vous qui trancherez.",
  },
];

/**
 * Chiffres du questbook, repris du README du depot de contenu.
 * Ce sont des valeurs mesurees, pas des arrondis marketing.
 */
export const questbook = {
  quetes: 2806,
  chapitres: 97,
  onglets: 10,
  modsCouverts: 107,
  modsTotal: 107,
  itemsIndexes: 17688,
} as const;
