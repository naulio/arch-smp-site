// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Le domaine sert au sitemap et aux URL absolues des balises Open Graph.
// Il vient de src/config/site.ts pour n'exister qu'a un seul endroit.
const SITE_URL = 'https://arch-smp.fr';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      // Pas de page technique dans le sitemap.
      filter: (page) => !page.includes('/api/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  devToolbar: {
    // La barre flottante d'Astro masque le bas de la page.
    // On la coupe : le site se regarde comme le verra un joueur.
    enabled: false,
  },
  build: {
    // Un seul fichier CSS plutot que des fragments par page :
    // moins de requetes, et la feuille est mise en cache une fois.
    inlineStylesheets: 'auto',
  },
  image: {
    // Formats modernes, generes au build.
    responsiveStyles: true,
  },
  prefetch: {
    // Prefetch au survol : la navigation entre pages parait instantanee
    // sans precharger tout le site des l'arrivee.
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
