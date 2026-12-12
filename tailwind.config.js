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
        'diva-navy': { ...colors.sky, midnight: '#00010b' },
        'diva-gold': colors.amber,
        'diva-sand': { 50: '#fcfaf6', 100: '#f6f0e6', 200: '#e7dac7' },
      },
      // Fluid equivalents of the inner pages' responsive heading and lead sizes.
      // Body, small text and labels use the rest of Tailwind's rem scale.
      fontSize: {
        display: ['clamp(2.125rem, 4.6vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.04em' }],
        section: ['clamp(1.875rem, 3.6vw, 3rem)', { lineHeight: '1.13', letterSpacing: '-0.035em' }],
        lead: ['clamp(1rem, 1.45vw, 1.25rem)', { lineHeight: '1.6' }],
      },
      animation: {
        'fade-in-down': 'fadeInDown 1s ease-out',
        'fade-in-up': 'fadeInUp 1s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'float-gentle': 'floatGentle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'fade-in-brand': 'fadeInBrand 0.8s ease-out forwards',
      },
      keyframes: {
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(-10px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200px 0' },
          '100%': { backgroundPosition: 'calc(200px + 100%) 0' },
        },
        sparkle: {
          '0%, 100%': { 
            opacity: '0.3', 
            transform: 'scale(0.8) rotate(0deg)' 
          },
          '50%': { 
            opacity: '1', 
            transform: 'scale(1.2) rotate(180deg)' 
          },
        },
        fadeInBrand: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px) scale(0.95)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0) scale(1)'
          },
        },
      },
      boxShadow: {
        'colored-pink': `0 20px 25px -5px ${colors.pink[500]}33`,
        'glow-pink': `0 0 20px ${colors.pink[500]}4d`,
      },
      backdropBlur: {
        xs: '2px',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
};
