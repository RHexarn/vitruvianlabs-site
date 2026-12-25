/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090C10',
        marble: '#0E131A',
        basalt: '#141A23',
        elevated: '#1B2330',
        ionic: '#242E3D',
        ivory: '#F0E8D8',
        alabaster: '#C9C0AF',
        muted: '#8E96A4',
        electrum: '#D4AF6A',
        bronze: '#B88A44',
        verdigris: '#56C2A8',
        terracotta: '#E06D53',
        aegean: '#5DA9D6',
        amber: '#E5A95C',
      },
      fontFamily: {
        temple: ['Cinzel', 'Trajan Pro', 'Palatino Linotype', 'Georgia', 'serif'],
        editorial: ['Cormorant Garamond', 'Palatino Linotype', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Mono', 'Consolas', 'monospace'],
      },
      spacing: {
        fib1: '5px',
        fib2: '8px',
        fib3: '13px',
        fib4: '21px',
        fib5: '34px',
        fib6: '55px',
        fib7: '89px',
      },
      borderRadius: {
        stone: '2px',
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        fast: '180ms',
        mid: '380ms',
        slow: '900ms',
      },
    },
  },
  plugins: [],
};
