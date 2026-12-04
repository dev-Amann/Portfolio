import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://amann-singh.vercel.app',
  trailingSlash: 'never',
  devToolbar: {
    enabled: false,
  },
});
