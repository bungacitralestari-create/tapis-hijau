/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#005C55',
          container: '#0F766E',
          inverse: '#80D5CB',
          fixed: '#9CF2E8',
        },
        secondary: {
          DEFAULT: '#3B665F',
          container: '#BDECE2',
          light: '#A2D0C6',
        },
        tertiary: {
          DEFAULT: '#734700',
          container: '#945D00',
          light: '#FFB95F',
          gold: '#FFDDB8',
        },
        surface: {
          DEFAULT: '#FAF8FF',
          clean: '#FFFFFF',
          'container-low': '#F2F3FF',
          'container': '#EAEDFF',
          'container-high': '#E2E7FF',
          'container-highest': '#DAE2FD',
        },
        'on-surface': {
          DEFAULT: '#131B2E',
          variant: '#3E4947',
          muted: '#6E7977',
        },
        status: {
          urgent: '#BA1A1A',
          success: '#16A34A',
          warning: '#D97706',
          info: '#0284C7',
          assigned: '#7E22CE',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(19, 27, 46, 0.04)',
        'soft-md': '0 4px 20px rgba(19, 27, 46, 0.08)',
      }
    },
  },
  plugins: [],
}

