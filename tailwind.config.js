/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Helvetica Neue Rowman"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        // Fuchsia accent kept per brand decision (web-only flair)
        accent: {
          DEFAULT: '#E879F9',
          soft: '#F0ABFC',
          glow: 'rgba(217, 70, 239, 0.6)',
        },
      },
      letterSpacing: {
        widest: '0.32em',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-up': 'fadeUp 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
