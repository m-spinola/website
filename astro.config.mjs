import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.miguelspinola.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Load the next page as soon as a link is hovered, so page changes feel instant
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
