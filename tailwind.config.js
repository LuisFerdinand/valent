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
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#325182',
          600: '#2a4574',
          700: '#233a65',
          800: '#1c2f56',
          900: '#162447',
        },
        secondary: {
          50: '#f1f5f9',
          100: '#e2e8f0',
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#162f56',
          600: '#0f1729',
          700: '#0c1220',
          800: '#0a0f1c',
          900: '#080c17',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #325182 0%, #162f56 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1a1a1a 0%, #0d1117 100%)',
      },
    },
  },
  plugins: [],
}