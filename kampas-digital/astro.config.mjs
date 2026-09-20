import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://kampasdigital.com',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
});
