/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        background: '#020604', // Very deep forest dark
        primary: '#34d399', // Mint green-400
        secondary: '#10b981', // Emerald-500
        accent: '#a3e635', // Cyber lime-400
        card: '#0a100c', // Deep forest card backing
      },
      boxShadow: {
        'neon-glow': '0 0 25px rgba(52, 211, 153, 0.15)',
        'neon-glow-accent': '0 0 25px rgba(163, 230, 53, 0.2)',
      }
    },
  },
  plugins: [],
}
