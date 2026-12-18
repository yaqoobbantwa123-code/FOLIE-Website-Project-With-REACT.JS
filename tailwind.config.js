/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        elevated: 'rgb(var(--elevated) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        faint: 'rgb(var(--faint) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        sand: 'rgb(var(--sand) / <alpha-value>)',
        olive: 'rgb(var(--olive) / <alpha-value>)',
        gold: 'rgb(var(--gold) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        /* Fixed tokens for always-dark surfaces (footer/dark promos). */
        cream: 'rgb(var(--cream) / <alpha-value>)',
        'cream-muted': 'rgb(var(--cream-muted) / <alpha-value>)',
        'cream-faint': 'rgb(var(--cream-faint) / <alpha-value>)',
        'ink-deep': 'rgb(var(--ink-deep) / <alpha-value>)',
        'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.64rem', { lineHeight: '1.1rem', letterSpacing: '0.14em' }],
      },
      letterSpacing: {
        editorial: '0.24em',
        wide2: '0.16em',
      },
      maxWidth: {
        shell: '96rem',
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(41,37,31,0.35)',
        cover: '0 26px 50px -24px rgba(41,37,31,0.55)',
        lift: '0 32px 60px -30px rgba(41,37,31,0.5)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-600px 0' },
          '100%': { backgroundPosition: '600px 0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
