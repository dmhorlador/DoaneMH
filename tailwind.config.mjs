/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './sections/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body:    ['var(--font-body)',    'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
      },
      colors: {
        pink: {
          DEFAULT: '#ff2d87',
          bright:  '#ff5ca8',
          dim:     '#c01460',
        },
        dark: { DEFAULT: '#05050f', card: '#0d0d1a' },
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'float':     'float 7s ease-in-out infinite',
        'pulse-glow':'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
