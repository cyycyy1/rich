// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://cyycyy1.github.io',
	base: '/rich',
	integrations: [mdx(), sitemap()],
});
