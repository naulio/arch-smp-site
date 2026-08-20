/**
 * ============================================================
 *  CONTENU EDITORIAL
 * ============================================================
 *
 *  Les sections sont alimentees par ces donnees plutot que
 *  d'etre ecrites en dur dans les composants. Changer un titre,
 *  une description ou une image ne demande donc jamais de
 *  toucher a la mise en page.
 *
 *  Les images sont referencees par chemin depuis /public/assets.
 *  Un emplacement vide (null) affiche un cadre neutre plutot
 *  qu'une image cassee : le site reste presentable meme
 *  incomplet.
 */

export type Pilier = {
  id: string;
  titre: string;
  texte: string;
  detail: string;
  image: string | null;
};

/**
 * Les trois mots du blason : EXPLORE · SURVIVE · INNOVATE.
 * C'est l'ossature de la SMP, autant s'en servir comme fil.
 */
export const piliers: Pilier[] = [
  {
    id: 'explorer',
    titre: 'Explorer',
    texte:
      "Le monde est vaste et on ne l'a pas encore fini. Des biomes qu'on ne connaissait pas, des structures qu'on découvre en direct, et des distances qui se marchent vraiment.",
    detail: 'Terralith · Distant Horizons · nouvelles dimensions',
    image: '/assets/world/explore.jpg',
  },
  {
    id: 'survivre',
    titre: 'Survivre',
    texte:
      "La survie n'est pas décorative. Il faut manger, se soigner, se préparer avant de partir loin. On meurt, on repart, on raconte.",
    detail: 'Survie renforcée · combat retravaillé · saisons',
    image: '/assets/world/survive.jpg',
  },
  {
    id: 'innover',
    titre: 'Innover',
    texte:
      "Create, l'automatisation, les fermes qui tournent toutes seules et les projets démesurés qu'on commence à trois et qu'on finit à huit.",
    detail: 'Create · Applied Energistics · ingénierie',
    image: '/assets/world/innovate.jpg',
  },
];

/**
 * Ce qu'on fait vraiment sur le serveur. Volontairement concret :
 * personne ne rejoint une SMP pour une "expérience immersive".
 */
export const experiences = [
  {
    titre: 'On construit une ville',
    texte:
      "Pas chacun dans son coin. Une capitale commune, des quartiers, des routes entre les bases. Ça prend des semaines et c'est le but.",
    tag: 'Construction',
  },
  {
    titre: 'On lance des chantiers absurdes',
    texte:
      "Une ferme à fer visible depuis l'autre bout de la map, un train qui traverse trois biomes. Quelqu'un propose, deux personnes disent oui, c'est parti.",
    tag: 'Ingénierie',
  },
  {
    titre: 'On organise des événements',
    texte:
      "Des soirées à thème, des courses, des donjons qu'on fait en groupe. Annoncés sur le Discord, souvent improvisés le soir même.",
    tag: 'Communauté',
  },
  {
    titre: 'On stream',
    texte:
      "Une partie de la saison se joue en direct sur Twitch. Le chat participe, propose, sabote parfois.",
    tag: 'Twitch',
  },
];

/**
 * Les etapes d'installation, cote joueur.
 * Le texte suit exactement ce que fait play.ps1 : pas de promesse
 * qui ne correspond pas au comportement reel du launcher.
 */
export const etapesInstallation = [
  {
    num: '01',
    titre: 'Télécharge le launcher',
    texte:
      "Un installeur classique. Tu choisis où l'installer, comme n'importe quel logiciel.",
  },
  {
    num: '02',
    titre: 'Choisis ton dossier et ta mémoire',
    texte:
      "Au premier lancement, le launcher demande où installer le jeu et combien de mémoire lui allouer. Prévois environ 8 Go d'espace libre.",
  },
  {
    num: '03',
    titre: 'Connecte ton compte Microsoft',
    texte:
      "Un code s'affiche, la page officielle de Microsoft s'ouvre. Tu colles, tu valides. Le launcher ne voit jamais ton mot de passe.",
  },
  {
    num: '04',
    titre: 'Laisse tourner',
    texte:
      "Minecraft, NeoForge, Java et les 340 mods s'installent tout seuls. Compte un moment la première fois, puis c'est immédiat.",
  },
  {
    num: '05',
    titre: 'Joue',
    texte:
      "Les fois suivantes, un clic sur Jouer suffit. Les mises à jour de la saison arrivent automatiquement.",
  },
];

/**
 * Section transparence. Chaque reponse doit rester verifiable :
 * si on ne peut pas le prouver, on ne l'ecrit pas.
 */
export const transparence = [
  {
    question: "C'est quoi exactement, ce launcher ?",
    reponse:
      "Un programme qui installe Minecraft, le chargeur de mods NeoForge, Java et les mods de la saison, puis lance le jeu. Rien d'autre. Il ne tourne pas en fond, il ne s'installe pas au démarrage de Windows.",
  },
  {
    question: 'Pourquoi je ne peux pas juste rejoindre avec le launcher officiel ?',
    reponse:
      "Parce que la SMP tourne avec 340 mods qui doivent être exactement les mêmes chez tout le monde. Les installer à la main prendrait une soirée et la moindre différence de version empêche de se connecter.",
  },
  {
    question: 'Est-ce que vous voyez mon mot de passe Microsoft ?',
    reponse:
      "Non, et techniquement c'est impossible. La connexion passe par la page officielle de Microsoft avec un code à usage unique. Le launcher ne reçoit qu'un jeton d'accès, jamais tes identifiants.",
  },
  {
    question: 'Comment je vérifie ce que je télécharge ?',
    reponse:
      "Le code du launcher et la liste complète des fichiers sont publics sur GitHub. Chaque archive est publiée avec son empreinte SHA-256, que le launcher revérifie après téléchargement avant d'installer quoi que ce soit.",
  },
  {
    question: 'Et si Windows affiche un avertissement ?',
    reponse:
      "C'est probable : l'installeur n'est pas signé par un certificat commercial, qui coûte plusieurs centaines d'euros par an. SmartScreen prévient alors pour tout programme peu répandu. On préfère te le dire ici plutôt que de faire semblant que ça n'arrivera pas.",
  },
];

/**
 * Le lore. VOLONTAIREMENT VIDE.
 *
 * Rien n'a ete etabli officiellement, et inventer l'histoire d'un
 * serveur a la place de ceux qui le font serait le pire service a
 * leur rendre. La structure est prete : ajouter des entrees ici
 * fait apparaitre la section sur /smp automatiquement.
 */
export const lore: { titre: string; texte: string; image?: string }[] = [];
