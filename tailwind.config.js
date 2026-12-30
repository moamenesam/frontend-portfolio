/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08090A',
        coal: '#0D0F10',
        edge: '#1B1E20',
        cream: '#F1EDE4',
        mist: '#8B918C',
        lime: '#C9F24D',
      },
      // One family for the whole site: Inter Tight. No serif, no mono.
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        mono: ['"Inter Tight"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
}
