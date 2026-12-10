import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'hakaseken-dev-web',
    compatibilityDate: '2026-12-10',
    assets: {
      notFoundHandling: '404-page',
    },
  },
});
