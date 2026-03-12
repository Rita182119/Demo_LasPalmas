// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        modern: {
          vino: '#722f37',
          'vino-oscuro': '#4a1e24',
          humo: '#2d2d2d',
          negro: '#121212',
          plata: '#e0e0e0',
          blanco: '#f5f5f5',
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-vino': 'linear-gradient(135deg, #722f37 0%, #4a1e24 100%)',
        'gradient-humo': 'linear-gradient(135deg, #2d2d2d 0%, #121212 100%)',
      },
      boxShadow: {
        'modern': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        'vino': '0 20px 40px -15px rgba(114, 47, 55, 0.3)',
      },
    },
  },
  plugins: [],
}