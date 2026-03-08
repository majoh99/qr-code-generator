/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				sans: ["Inter", "sans-serif"],
				display: ["Poppins", "sans-serif"],
			},
			colors: {
				brand: {
					dark: "#0f172a", // Sidebar bg
					purple: "#6366f1", // Primary accent
					light: "#f8fafc", // Main bg
					card: "#ffffff", // Card bg
				},
			},
			boxShadow: {
				soft: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)",
				glow: "0 0 20px rgba(99, 102, 241, 0.5)",
			},
		},
	},
	plugins: [],
};
