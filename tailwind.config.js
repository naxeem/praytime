/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./public/**/*.{html,js}"],
	theme: {
		extend: {
			fontFamily: {
				sans: ['"Instrument Sans"', "system-ui", "-apple-system", "sans-serif"],
				serif: ['"Newsreader"', "Georgia", "Cambria", "serif"],
			},
		},
	},
	plugins: [],
};
