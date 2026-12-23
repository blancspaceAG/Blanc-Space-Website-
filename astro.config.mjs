// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';

// Sur GitHub, l'adresse du site se déduit du nom du dépôt : rien à changer si on le renomme.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const host = `${owner}.github.io`.toLowerCase();
const online = repo ? { site: `https://${host}`, base: repo.toLowerCase() === host ? '/' : `/${repo}` } : {};

// Les pistes A, B, C et D (réserve d'idées) s'ouvrent en local,
// mais ne sont jamais incluses dans la version finale.
const explorations = {
  name: 'explorations',
  hooks: {
    /** @param {any} o */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      const routes = {
        '/da/subtitles': 'subtitles', '/da/edit': 'edit', '/da/table': 'table',
        '/da/blank': 'a/index', '/about': 'a/about', '/writing': 'a/writing', '/films': 'a/films/index', '/films/[slug]': 'a/films/[slug]',
      };
      for (const [pattern, file] of Object.entries(routes)) {
        const entrypoint = `./src/explorations/pages/${file}.astro`;
        if (existsSync(entrypoint)) injectRoute({ pattern, entrypoint });
      }
    },
  },
};

export default defineConfig({ ...online, integrations: [explorations], devToolbar: { enabled: false } });
