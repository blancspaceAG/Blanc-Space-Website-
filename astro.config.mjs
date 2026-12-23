// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';

// Sur GitHub, l'adresse du site se déduit du nom du dépôt : rien à changer si on le renomme.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const host = `${owner}.github.io`.toLowerCase();
const online = repo ? { site: `https://${host}`, base: repo.toLowerCase() === host ? '/' : `/${repo}` } : {};

// Les pistes B, C et D (réserve d'idées) s'ouvrent en local sur /da/…,
// mais ne sont jamais incluses dans la version finale.
const explorations = {
  name: 'explorations',
  hooks: {
    /** @param {any} o */
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      for (const p of ['subtitles', 'edit', 'table'])
        if (existsSync(`./src/explorations/pages/${p}.astro`)) injectRoute({ pattern: `/da/${p}`, entrypoint: `./src/explorations/pages/${p}.astro` });
    },
  },
};

export default defineConfig({ ...online, integrations: [explorations], devToolbar: { enabled: false } });
