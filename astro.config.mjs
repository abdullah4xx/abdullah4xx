import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://abdullah4xx.github.io',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: { enabled: false },
});
