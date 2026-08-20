# Mettre le site en ligne

De ton disque dur à une adresse publique. Compte 15 minutes la première fois.

---

## Étape 1 — Envoyer le code sur GitHub

Ouvre PowerShell **dans le dossier du projet** et lance :

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File deployer.ps1
```

Le script s'occupe de tout, dans l'ordre :

1. il vérifie que `git` et `gh` sont installés, et propose d'installer `gh` s'il manque ;
2. il te connecte à GitHub si tu ne l'es pas — **la connexion se fait dans ton navigateur**, il te donne un code à coller, il ne voit jamais ton mot de passe ;
3. il demande le compte et le nom du dépôt (par défaut `thearchmc/arch-smp-site`) ;
4. il vérifie que le compte existe avant de tenter quoi que ce soit ;
5. il crée le dépôt, valide le code et l'envoie.

> **Le compte `thearchmc` doit exister avant.** Si ce n'est pas encore le cas, crée-le sur github.com — soit un compte, soit une organisation. Le script te le dira et te proposera d'utiliser ton compte personnel à la place.

---

## Étape 2 — Vercel

### 2.1 Créer le projet

1. Va sur **[vercel.com](https://vercel.com)** et connecte-toi **avec GitHub**. C'est le plus simple : Vercel voit alors tes dépôts directement.
2. Clique sur **Add New…** puis **Project**.
3. Dans la liste, trouve **`arch-smp-site`** et clique sur **Import**.

> Si le dépôt n'apparaît pas, clique sur **Adjust GitHub App Permissions** et autorise Vercel à voir le compte `thearchmc`.

### 2.2 Réglages

Vercel reconnaît Astro tout seul. Vérifie simplement que ça affiche :

| Champ | Valeur attendue |
|---|---|
| Framework Preset | **Astro** |
| Build Command | `astro build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Root Directory | `./` |

**Ne touche à rien d'autre.** Il n'y a aucune variable d'environnement à créer : le site fonctionne entièrement sans secret.

### 2.3 Déployer

Clique sur **Deploy**. Compte une à deux minutes.

Tu obtiens une adresse du type `arch-smp-site.vercel.app`. **Le site est en ligne.**

---

## Étape 3 — Le nom de domaine chez OVH

### 3.1 Déclarer le domaine dans Vercel

1. Dans ton projet Vercel : **Settings** → **Domains**.
2. Saisis ton domaine, par exemple `arch-smp.fr`, puis **Add**.
3. Vercel affiche les enregistrements DNS à créer. **Garde cette page ouverte.**

### 3.2 Créer les enregistrements chez OVH

1. Espace client OVH → **Noms de domaine** → ton domaine → onglet **Zone DNS**.
2. Ajoute les deux entrées suivantes :

| Type | Sous-domaine | Cible |
|---|---|---|
| `A` | *(laisser vide)* | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com.` |

> Le point final du `CNAME` est important chez OVH.
> Si une entrée `A` ou `CNAME` existe déjà sur ces sous-domaines, **supprime-la d'abord** : deux entrées contradictoires empêchent la propagation.

3. Valide la zone DNS.

### 3.3 Attendre

La propagation prend **de quelques minutes à quelques heures**. Vercel passe le domaine en `Valid Configuration` tout seul et génère le certificat HTTPS sans rien te demander.

---

## Étape 4 — Après la mise en ligne

Deux valeurs à mettre à jour une fois le vrai domaine connu.

### 4.1 L'adresse du site

Dans **`src/config/site.ts`** :

```ts
url: 'https://arch-smp.fr',   // ton vrai domaine
```

Puis dans **`astro.config.mjs`** :

```js
const SITE_URL = 'https://arch-smp.fr';
```

Cette adresse sert au sitemap et aux images de partage. Tant qu'elle est fausse, les aperçus sur Discord et Twitter pointent dans le vide.

### 4.2 Le lecteur Twitch

Twitch refuse d'être embarqué sur un domaine non déclaré. Dans **`src/config/site.ts`** :

```ts
parents: ['localhost', '127.0.0.1', 'arch-smp.fr', 'www.arch-smp.fr'],
```

Ajoute aussi `arch-smp-site.vercel.app` si tu veux que le lecteur marche sur l'adresse Vercel.

### 4.3 Republier

```powershell
git add -A
git commit -m "Domaine de production"
git push
```

**Vercel redéploie tout seul à chaque push.** Il n'y a rien d'autre à faire, jamais.

---

## Les choses à changer plus tard

Tout est dans **`src/config/site.ts`**. Une seule ligne à modifier par information.

| Quand | Quoi |
|---|---|
| Le Discord ouvre | `links.discord` — remplace `DISCORD_INVITE_PLACEHOLDER` par la vraie invitation. Les boutons désactivés deviennent cliquables automatiquement. |
| Nouvelle version du launcher | `launcher.version`, `launcher.installerUrl` et `launcher.installerSha256`. |
| Le serveur a une IP publique | `server.address` — actuellement `null`, donc aucune IP n'est affichée. |
| Nouvelle saison | `server.season`. |

Le contenu éditorial (piliers, expériences, étapes d'installation, questions de transparence) est dans **`src/data/content.ts`**. Le lore est dans **`src/data/lore.ts`** : ajouter un chapitre suffit, la hauteur de la séquence et la barre de progression s'adaptent seules.

---

## Si ça coince

**Le build échoue sur Vercel.** Lance `npm run build` en local : l'erreur sera la même, en plus lisible.

**Le domaine reste en `Invalid Configuration`.** Il reste presque toujours un ancien enregistrement `A` ou `CNAME` dans la zone OVH. Vérifie qu'il n'y a qu'une seule entrée par sous-domaine.

**Le lecteur Twitch affiche une erreur.** Le domaine n'est pas dans `twitch.parents`. C'est une exigence de Twitch, pas un bug du site.

**Les aperçus de partage montrent une vieille image.** Discord et Twitter gardent les aperçus en cache plusieurs heures. Pour forcer : [cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator).
