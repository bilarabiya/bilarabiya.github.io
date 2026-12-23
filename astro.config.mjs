import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bilarabiya.github.io',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: {
    shikiConfig: { themes: { light: 'vitesse-light', dark: 'vitesse-dark' }, defaultColor: false },
  },
});
