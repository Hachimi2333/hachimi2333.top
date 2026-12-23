// Copyright (c) 2026 Hachimi2333
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinksAndLazyImages } from './src/lib/satteri-plugins.ts';

export default defineConfig({
  site: 'https://hachimi2333.top',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    processor: satteri({
      hastPlugins: [externalLinksAndLazyImages],
    }),
  },
});
