/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        display: ['Barlow Condensed', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        void: '#0A0D14',
        industrial: '#1A2432',
        steel: '#35485C',
        concrete: '#72869A',
        dust: '#C4C9CC',
        signal: '#4C8FCB',
      },
    },
  },
  plugins: [],
} 