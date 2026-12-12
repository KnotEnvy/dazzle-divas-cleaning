const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'diva-pink': colors.pink,
        'diva-cyan': colors.cyan,
        'diva-navy': colors.sky,
        'diva-gold': colors.amber,
        'diva-sand': { 50: '#fcfaf6', 100: '#f6f0e6', 200: '#e7dac7' },
      },
      // Shared fluid scale for display headings, sections and introductory copy.
      // Body, small text and labels use the rest of Tailwind's rem scale.
      fontSize: {
        display: ['clamp(2.5rem, 5.2vw, 4.75rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        section: ['clamp(2rem, 3.6vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        lead: ['clamp(1rem, 1.45vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-gentle': 'floatGentle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-10px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'colored-pink': `0 20px 25px -5px ${colors.pink[500]}33`,
        'glow-pink': `0 0 20px ${colors.pink[500]}4d`,
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
