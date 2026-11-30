// @ts-check

import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { embedIntegrations } from './astro-embed-unified.mjs';
import { isNoindexRoute } from './src/utils/seo.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://worldoftim.org',
	// astro-embed must come before mdx so media URLs on their own line become embeds.
	integrations: [
		...embedIntegrations(),
		mdx(),
		sitemap({ filter: (page) => !isNoindexRoute(new URL(page).pathname) }),
	],
	// astro-embed uses remark plugins, which need the unified Markdown processor on Astro 7.
	markdown: { processor: unified() },
	// Lumos components import from `src` via `@/`.
	vite: {
		resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
		// Lumos' modern CSS nesting needs a slightly newer browser target.
		build: { cssTarget: 'safari15.4' },
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Inter',
			cssVariable: '--font-inter',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/inter-regular.woff2'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/inter-bold.woff2'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: 'Poppins',
			cssVariable: '--font-poppins',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/poppins-regular.woff2'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/poppins-semibold.woff2'],
						weight: 600,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/poppins-bold.woff2'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
