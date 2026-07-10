/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // ─── Color System ───────────────────────────────────────────────
      colors: {
        // Blacks & Darks
        'hp-black':    '#080808',
        'hp-void':     '#000000',
        'hp-dark':     '#0e0e0e',
        'hp-charcoal': '#1a1a1a',
        'hp-graphite': '#2a2a2a',
        'hp-dim':      '#3a3a3a',

        // Whites & Lights
        'hp-white':    '#f8f8f8',
        'hp-cream':    '#efefef',
        'hp-muted':    '#aaaaaa',
        'hp-subtle':   '#666666',

        // Gold Accents — used sparingly
        'hp-gold':     '#c8a96e',
        'hp-gold-dim': '#8a6e3e',
        'hp-gold-bright': '#e4c07a',
      },

      // ─── Typography ─────────────────────────────────────────────────
      fontFamily: {
        // Primary editorial / display
        display: ['\'Cormorant Garamond\'', 'Georgia', 'serif'],
        // Clean sans-serif for UI labels
        sans:    ['\'Inter\'', 'system-ui', 'sans-serif'],
        // Monospace for technical labels
        mono:    ['\'JetBrains Mono\'', 'monospace'],
      },
      fontSize: {
        // Cinematic headline scale
        'display-2xl': ['clamp(4rem, 12vw, 14rem)',  { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        'display-xl':  ['clamp(3rem, 9vw, 10rem)',   { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        'display-lg':  ['clamp(2.5rem, 7vw, 7rem)',  { lineHeight: '0.94', letterSpacing: '-0.025em' }],
        'display-md':  ['clamp(2rem, 5vw, 5rem)',    { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-sm':  ['clamp(1.5rem, 3.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        // Label / UI scale
        'label-lg':   ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.15em' }],
        'label-md':   ['0.75rem',  { lineHeight: '1.4', letterSpacing: '0.18em' }],
        'label-sm':   ['0.625rem', { lineHeight: '1.4', letterSpacing: '0.22em' }],
      },

      // ─── Spacing ────────────────────────────────────────────────────
      spacing: {
        'section':  '12vw',
        'gutter':   '6vw',
        'col-gap':  '2.5vw',
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },

      // ─── Animation / Transition ──────────────────────────────────────
      transitionTimingFunction: {
        'expo-out':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in':   'cubic-bezier(0.7, 0, 0.84, 0)',
        'expo-io':   'cubic-bezier(0.87, 0, 0.13, 1)',
        'circ-out':  'cubic-bezier(0, 0.55, 0.45, 1)',
        'back-out':  'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1000': '1000ms',
        '1200': '1200ms',
        '1500': '1500ms',
      },

      // ─── Layout ─────────────────────────────────────────────────────
      screens: {
        'xs':  '480px',
        'sm':  '640px',
        'md':  '768px',
        'lg':  '1024px',
        'xl':  '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      },

      // ─── Keyframes ──────────────────────────────────────────────────
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(1.5rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'line-reveal': {
          '0%':   { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up':     'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in':     'fade-in 0.6s ease forwards',
        'line-reveal': 'line-reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer':     'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}
