/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/react-app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cores tiradas do logo PLAGE System
        petrol: { DEFAULT: '#04393F', deep: '#022A2F', soft: '#0B4A51' },
        teal: { DEFAULT: '#00B894', ink: '#007A63', pale: '#D5EFE7' },
        gold: { DEFAULT: '#E5BA48', light: '#FCCE63', deep: '#C9A227' },
        paper: '#EEF3F1',
        ink: { DEFAULT: '#10292C', muted: '#4A6260' },
        line: '#C9D8D4',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { prose: '65ch' },
    },
  },
  plugins: [],
};
