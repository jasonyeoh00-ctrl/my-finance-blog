import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://wealth-wisdom.finance',
  markdown: {
    shikiConfig: {
      theme: 'dark-plus',
    },
  },
});
