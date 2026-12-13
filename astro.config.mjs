import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const base = process.env.SITE_BASE || '/';

export default defineConfig({
  output: 'static',
  site: 'https://yashwoodstock-blip.github.io',
  base,
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
