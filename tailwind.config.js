/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#fffbee', // page background
          soft: '#fcf1e0', // soft section background
        },
        maroon: {
          DEFAULT: '#842a22',
          dark: '#5e1c16', // hover
        },
        gold: {
          DEFAULT: '#d8b979', // decoration only: lines, icons, borders
          text: '#8a6a2c', // readable gold for text
          light: '#f1e2c2',
        },
        ink: {
          DEFAULT: '#3b211c', // main text
          muted: '#6b4a3e',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        arch: '999px 999px 1.25rem 1.25rem',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(94, 28, 22, 0.18)',
        lift: '0 22px 40px -18px rgba(94, 28, 22, 0.30)',
      },
      maxWidth: {
        site: '76rem',
      },
    },
  },
  plugins: [],
};
