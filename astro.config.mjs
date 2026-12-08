// @ts-check
import { defineConfig } from 'astro/config';

// Trang chạy ở https://tamjnhhien.github.io/summarize_knowledge/
export default defineConfig({
  site: 'https://tamjnhhien.github.io',
  base: '/summarize_knowledge',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
