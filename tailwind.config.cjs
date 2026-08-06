/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
				serif: ['Iowan Old Style', 'Palatino Linotype', 'Palatino', 'Book Antiqua', 'Georgia', 'serif'],
			},
		},
	},
	plugins: [require("@tailwindcss/typography"), require("daisyui")],
	daisyui: {
		// One light theme, defined here so the whole site has a single source of truth
		// for colour. Edit these values to restyle everything at once.
		themes: [
			{
				paper: {
					"primary": "#1d4e6f",          // links, accents, active nav
					"primary-content": "#ffffff",
					"secondary": "#5b6b76",
					"secondary-content": "#ffffff",
					"accent": "#8a6d3b",
					"accent-content": "#ffffff",
					"neutral": "#2b2b29",
					"neutral-content": "#f7f7f5",
					"base-100": "#ffffff",         // page surface
					"base-200": "#f6f6f3",         // cards, sidebar
					"base-300": "#e4e3de",         // borders, dividers
					"base-content": "#1b1b1a",     // body text
					"info": "#2b6a8f",
					"success": "#2e7d51",
					"warning": "#a37012",
					"error": "#a13a2f",
					"--rounded-box": "0.5rem",
					"--rounded-btn": "0.375rem",
					"--rounded-badge": "0.25rem",
					"--border-btn": "1px",
					"--animation-btn": "0.15s",
					"--animation-input": "0.15s",
				},
			},
		],
		darkTheme: false,
		logs: false,
	}
}
