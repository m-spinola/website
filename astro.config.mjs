import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.miguelspinola.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
