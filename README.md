# A·R·C·H — site officiel

Site de la SMP **A·R·C·H**. Minecraft 1.21.1, NeoForge, 340 mods, un launcher maison.

> Ce dépôt contient **uniquement le site**. Le launcher vit dans
> [`naulio/the-arch-pack`](https://github.com/naulio/the-arch-pack), le questbook et le lore ailleurs.
> Rien n'est partagé entre les deux : le site lit des informations, il n'en modifie aucune.

---

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
```

```bash
npm run build    # génère dist/
npm run preview  # sert dist/ en local
```

Node 18 minimum. Aucune clé, aucun compte, aucune variable d'environnement nécessaires pour développer.

---

## Ce qu'il y a dedans

```
src/
├── config/site.ts        ← TOUTE la configuration : liens, versions, chiffres
├── data/
│   ├── content.ts        ← contenu éditorial des sections
│   └── lore.ts           ← chapitres des Chroniques + chiffres du questbook
├── layouts/
│   └── BaseLayout.astro  ← <head>, SEO, Open Graph, scripts d'animation
├── components/
│   ├── intro/            ← la porte d'entrée
│   ├── home/             ← sections de l'accueil
│   ├── launcher/         ← téléchargement, étapes, transparence
│   ├── community/        ← intégration Twitch
│   ├── nav/              ← en-tête et navigation mobile
│   └── ui/               ← boutons, sections, blason, statistiques
├── pages/                ← une page = un fichier
└── styles/global.css     ← système de design
```

### La règle

**Aucun lien, aucune version, aucun chiffre n'est écrit en dur dans un composant.**
Tout passe par `src/config/site.ts`. Changer une information se fait à un seul endroit.

---

## Choix techniques

**[Astro](https://astro.build)** — le site est presque entièrement statique. Astro n'envoie aucun JavaScript par défaut, ce qui donne une page qui s'affiche instantanément. Le peu de JS présent (**~2 Ko gzippés au total**) sert aux animations et au menu mobile.

**Tailwind v4** — via le plugin Vite, sans fichier de configuration. Les couleurs et polices du projet sont déclarées une fois dans `@theme`.

**Aucune bibliothèque d'animation.** Ni GSAP, ni Framer Motion. Les révélations au scroll utilisent un `IntersectionObserver`, la parallaxe et les séquences longues une boucle `requestAnimationFrame`. Une dépendance de 50 Ko pour ce que font 40 lignes n'aurait rien apporté.

**Polices auto-hébergées** — Archivo (variable, axes graisse *et* largeur) pour les titres, Inter pour le texte. Aucune requête vers Google Fonts, donc aucun tiers qui voit passer tes visiteurs.

---

## Les animations

| Où | Quoi |
|---|---|
| Entrée du site | Une arche de pierre fermée. Le scroll ne fait pas défiler la page, il **ouvre la porte**. Tout est en SVG. Vue une fois par session. |
| Sections | Révélation progressive à l'approche, avec décalages en cascade. |
| Hero | Parallaxe légère sur l'illustration, désactivée sous 768 px. |
| Chroniques | Un livre s'ouvre en 3D et ses pages se tournent au scroll. Le fond bascule au noir : rupture volontaire au milieu de la visite. |
| Questbook | Les compteurs montent une seule fois, à leur entrée à l'écran. |

**`prefers-reduced-motion` est respecté partout.** La porte n'apparaît pas, le livre devient une liste lisible, plus rien ne bouge — et aucun contenu n'est perdu au passage.

---

## Intégrations

### Twitch

Le lecteur **n'est pas chargé avec la page**. On affiche l'aperçu public de la chaîne, et l'iframe ne s'insère qu'au clic. Une page qui ne charge pas de tiers se charge plus vite, et ne fait suivre personne à personne.

Twitch exige que le domaine parent soit déclaré : `twitch.parents` dans `src/config/site.ts`.

Le statut live en temps réel demanderait l'API Helix, donc un secret côté serveur. Ce n'est pas branché : le site n'annonce jamais un direct qu'il n'a pas vérifié.

### Discord

Le serveur n'existe pas encore. `links.discord` vaut `DISCORD_INVITE_PLACEHOLDER`, et l'interface affiche un état « bientôt » **plutôt qu'un lien mort**. Le jour où la vraie invitation est renseignée, les boutons deviennent cliquables sans autre modification.

---

## Transparence du téléchargement

Le site ne dit jamais « garanti sans virus » : personne ne peut le prouver.
Il explique ce que fait le launcher, pourquoi il est nécessaire, d'où il vient, et donne de quoi vérifier — dépôt public, manifeste des 1 113 fichiers, empreinte SHA-256 de l'installeur.

L'installeur est servi depuis une **release publique**. Le dépôt de contenu étant privé, son URL brute renverrait 404 à tous les visiteurs.

---

## Mise en ligne

Voir **[DEPLOIEMENT.md](./DEPLOIEMENT.md)** : GitHub, Vercel, puis le domaine chez OVH, pas à pas.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File deployer.ps1
```

---

## Licence et marques

Projet communautaire, non affilié à Mojang Studios ni à Microsoft.
Minecraft est une marque de Mojang Studios.
