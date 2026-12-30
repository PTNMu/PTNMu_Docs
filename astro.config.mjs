// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'PTNMu Docs',
			description:
				'Panduan integrasi dan referensi REST API PTNMu untuk data PTN, prodi, dan perbandingan nilai SNBP/SNBT.',
			locales: {
				root: { label: 'Bahasa Indonesia', lang: 'id' },
			},
			logo: {
				src: './src/assets/logo-mark.png',
				alt: 'Logo PTNMu',
			},
			favicon: '/favicon.png',
			social: [
				{
					icon: 'github',
					label: 'GitHub PTNMu',
					href: 'https://github.com/PTNMu',
				},
			],
			customCss: ['./src/styles/custom.css'],
			components: {
				Hero: './src/components/Hero.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
			},
			expressiveCode: {
				defaultProps: { wrap: true },
			},
			sidebar: [
				{
					label: 'Mulai',
					items: [
						{ label: 'Memulai', slug: 'panduan/memulai' },
						{ label: 'Prinsip data', slug: 'panduan/prinsip-data' },
						{ label: 'Alur integrasi', slug: 'panduan/alur-integrasi' },
					],
				},
				{
					label: 'Referensi API',
					items: [
						{ label: 'Daftar endpoint', slug: 'referensi/endpoint' },
						{ label: 'Info service & health', slug: 'referensi/info-service' },
						{ label: 'Daftar PTN', slug: 'referensi/ptn' },
						{ label: 'Cari prodi', slug: 'referensi/cari-prodi' },
						{ label: 'Prodi per PTN', slug: 'referensi/prodi-ptn' },
						{ label: 'Detail prodi', slug: 'referensi/detail-prodi' },
						{ label: 'Rumpun', slug: 'referensi/rumpun' },
						{ label: 'Bandingkan nilai', slug: 'referensi/bandingkan' },
					],
				},
				{
					label: 'Skema data',
					items: [{ label: 'Objek & tipe data', slug: 'referensi/skema-data' }],
				},
			],
		}),
	],
});
