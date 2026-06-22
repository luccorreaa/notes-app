/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
      },
      colors: {
        bg: '#080808',
        surface: '#111111',
        border: '#1e1e1e',
        muted: '#3a3a3a',
      },
    },
  },
  plugins: [],
};
