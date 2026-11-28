/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#08090b',
          900: '#0c0d10',
          850: '#111318',
          800: '#171a20',
          700: '#22262e',
          600: '#33394480',
        },
        cobalt: {
          950: '#0a1230',
          900: '#0f1c4d',
          800: '#132a6b',
          700: '#1a3d94',
          600: '#2451c4',
          500: '#2e6bff',
          400: '#5586ff',
          300: '#7fa8ff',
          200: '#b3caff',
        },
        mist: {
          400: '#7c879e',
          300: '#9ba6bf',
          200: '#c3cbdb',
          100: '#e6e9f0',
          50: '#f5f6f8',
        },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        glow: '0 20px 60px -20px rgba(46, 107, 255, 0.45)',
        card: '0 24px 48px -24px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'radial-spot': 'radial-gradient(circle at 50% 0%, rgba(46,107,255,0.22), transparent 60%)',
      },
    },
  },
  plugins: [],
}
