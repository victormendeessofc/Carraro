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
        },
        // Azul-ciano da logo, medido nos pixels do letreiro da fachada (#16A1E8 / #17AAF0).
        // Trocar pelo valor exato quando chegar o vetor da logo.
        brand: {
          950: '#06202f',
          900: '#0a3550',
          800: '#0b5079',
          700: '#0a68a0',
          600: '#0b86c7',
          500: '#17a5ec',
          400: '#4dbcf3',
          300: '#86d3f7',
          200: '#bde7fb',
        },
        mist: {
          500: '#6b7891',
          400: '#8592aa',
          300: '#a3aec4',
          200: '#c3cbdb',
          100: '#e6e9f0',
          50: '#f5f6f8',
        },
      },
      fontFamily: {
        display: ['Unbounded', 'Manrope', 'system-ui', 'sans-serif'],
        serif: ['"Bodoni Moda"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        wordmark: ['Audiowide', 'Unbounded', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        card: '0 24px 48px -24px rgba(0, 0, 0, 0.7)',
        lift: '0 18px 40px -18px rgba(0, 0, 0, 0.8)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
    },
  },
  plugins: [],
}
