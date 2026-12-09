/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        railGreen: {
          DEFAULT: '#0B5D3B',
          dark: '#074229',
          light: '#127A4F',
          accent: '#199763',
          surface: '#EBF4F0',
        },
        railNavy: {
          DEFAULT: '#12304A',
          dark: '#0B1E2E',
          light: '#1B476D',
          surface: '#EEF3F7',
        },
        railBg: '#F7F5EF',
        railSurface: '#FFFFFF',
        railBorder: '#E5E0D5',
        railOrange: '#F37021',
        railAmber: '#D97706',
        railRed: '#DC2626',
        railCharcoal: '#1E293B',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      }
    },
  },
  plugins: [],
}

