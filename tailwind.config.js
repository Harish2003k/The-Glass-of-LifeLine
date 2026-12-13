/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        abyss: { 950: '#020611', 900: '#040d21', 800: '#081b3a', 700: '#0d2b57' },
        laser: { cyan: '#00f2fe', blue: '#4facfe', amber: '#ff9a00', crimson: '#ff2a5f' }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Space Grotesk', 'sans-serif']
      }
    },
  },
  plugins: [],
};
