import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bilarabiya.github.io',
  redirects: { '/en/projects/': '/en/', '/en/about/': '/en/' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: {
    shikiConfig: { themes: { light: 'vitesse-light', dark: 'vitesse-dark' }, defaultColor: false },
  },
});
