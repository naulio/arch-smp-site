/**
 * ============================================================
 *  CONFIGURATION CENTRALE DU SITE
 * ============================================================
 *
 *  C'est LE fichier a modifier quand une information change.
 *  Aucun lien, aucune version, aucune adresse ne doit etre
 *  ecrite en dur ailleurs dans le projet.
 *
 *  Les valeurs marquees TODO sont des emplacements en attente :
 *  elles sont volontairement fausses/nulles pour qu'on ne
 *  presente jamais une information inventee comme vraie.
 */

export const site = {
  name: 'A·R·C·H',
  nameFlat: 'ARCH',
  fullName: 'ARCH SMP',
  tagline: 'Explorer · Survivre · Innover',
  /** Une phrase. Ce qu'on repond quand on demande "c'est quoi ?" */
  pitch:
    "Un monde survie moddé, joué entre amis, sur un serveur qu'on fait grandir saison après saison.",
  /** Utilise pour les balises SEO et le partage. */
  description:
    "La SMP A·R·C·H : Minecraft 1.21.1 moddé, 340 mods, un launcher maison qui installe tout en un clic. Rejoins la saison en cours.",
  /** Remplacer par le vrai domaine au moment du deploiement. */
  url: 'https://arch-smp.fr',
  locale: 'fr_FR',
  lang: 'fr',
} as const;

/**
 * Liens externes. Un seul endroit.
 */
export const links = {
  twitch: 'https://twitch.tv/nauliio',
  twitchChannel: 'nauliio',
  github: 'https://github.com/naulio/the-arch-pack',
  githubReleases: 'https://github.com/naulio/the-arch-pack/releases',
  /**
   * TODO — Le Discord officiel n'existe pas encore.
   * Remplacer par l'invitation reelle. Tant que la valeur commence
   * par DISCORD_, l'interface affiche un etat "bientot" au lieu
   * d'un lien mort. Voir components/ui/DiscordButton.astro
   */
  discord: 'DISCORD_INVITE_PLACEHOLDER',
} as const;

/** Le Discord est-il reellement configure ? */
export const discordReady = !links.discord.startsWith('DISCORD_');

/**
 * Le serveur de jeu.
 */
export const server = {
  /** TODO — adresse publique du serveur. null = on n'affiche pas d'IP. */
  address: null as string | null,
  minecraftVersion: '1.21.1',
  loader: 'NeoForge',
  loaderVersion: '21.1.248',
  edition: 'Java Edition',
  /** Saison en cours. */
  season: 'Saison 1',
} as const;

/**
 * Le launcher.
 *
 * Les chiffres viennent du manifeste reel publie avec le pack :
 * https://github.com/naulio/the-arch-pack/releases/download/v1.0.0/pack.json
 */
export const launcher = {
  version: '1.7.0',
  /**
   * Lien direct vers l'installeur.
   *
   * Il est servi depuis la release PUBLIQUE de the-arch-pack. Le
   * depot quest-book-n-lore, ou vit le fichier source, est prive :
   * son URL raw renvoie 404 pour un visiteur, elle ne peut donc pas
   * servir sur un site public.
   *
   * Mettre null ici fait basculer les boutons vers la page des
   * releases, jamais vers un lien mort.
   */
  installerUrl:
    'https://github.com/naulio/the-arch-pack/releases/download/v1.0.0/TheArch-Setup.exe' as string | null,
  /** Poids exact, affiche a cote du bouton. */
  installerSizeMb: 9.5,
  /**
   * Empreinte SHA-256 de l'installeur, verifiee apres publication.
   * Permet au joueur de controler son telechargement lui-meme.
   * A regenerer a chaque nouvelle version de l'installeur.
   */
  installerSha256:
    '042af11edca577f7b552bdf1fa8eebf46847989d411b7e5799fc6b3a18a97141',
  releasePage: 'https://github.com/naulio/the-arch-pack/releases/tag/v1.0.0',
  manifestUrl:
    'https://github.com/naulio/the-arch-pack/releases/download/v1.0.0/pack.json',
  platforms: ['Windows 10', 'Windows 11'],
  /** Chiffres verifiables dans le manifeste. */
  stats: {
    mods: 340,
    configFiles: 773,
    downloadSizeMb: 1125,
    diskSpaceGb: 8,
  },
  /** Ce que le launcher installe, dans l'ordre reel. */
  installs: [
    'Minecraft 1.21.1',
    'NeoForge 21.1.248',
    'Java 21',
    'Les 340 mods de la saison',
    'Les configurations et ressources',
  ],
} as const;

/**
 * Le lien de telechargement effectivement utilise par les boutons.
 * Une seule source de verite.
 */
export const downloadUrl: string =
  launcher.installerUrl ?? launcher.releasePage;

/** Le telechargement direct est-il disponible ? */
export const directDownloadReady = launcher.installerUrl !== null;

/**
 * Navigation principale.
 */
export const nav = [
  { label: 'La SMP', href: '/smp' },
  { label: 'Le launcher', href: '/launcher' },
  { label: 'Communauté', href: '/communaute' },
] as const;

/**
 * Integration Twitch.
 *
 * Le lecteur embarque exige que le domaine parent soit declare.
 * En production, ajouter le vrai domaine ici. localhost est requis
 * pour le developpement.
 */
export const twitch = {
  channel: links.twitchChannel,
  /** Domaines autorises a embarquer le lecteur. */
  parents: [
  'localhost',              // développement, à garder
  '127.0.0.1',              // développement, à garder
  'arch-smp-site.vercel.app', // l'adresse que Vercel te donne
  'ton-domaine.fr',         // ton domaine OVH
  'www.ton-domaine.fr',     // la version www, souvent oubliée
],
  /**
   * Le statut live en temps reel demande l'API Helix, donc un
   * client secret cote serveur. Voir src/pages/api/twitch-status.ts
   * et le README. Sans configuration, le site affiche la chaine
   * sans pretendre connaitre son statut.
   */
  statusApiEnabled: false,
} as const;
