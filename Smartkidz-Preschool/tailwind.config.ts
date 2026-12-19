import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FDFBF7',
        surface: '#F5EFE4',
        card: '#FFFDF9',
        ink: {
          DEFAULT: '#1A1A1A',
          muted: '#544E46',
          subtle: '#726B61',
        },
        brand: {
          DEFAULT: '#0D5BA6',
          deep: '#083463',
          tint: '#EBF3FB',
        },
        sun: {
          DEFAULT: '#F29F05',
          warm: '#FFAA01',
          burnt: '#D95F02',
          tint: '#FEF5E2',
        },
        border: {
          DEFAULT: '#DDD2C0',
          strong: '#C4B59B',
        },
        track: {
          playgroup: '#0D5BA6',
          nursery: '#C41236',
          jrkg: '#D95F02',
          srkg: '#7A1288',
          daycare: '#5E8508',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        offset: '4px 4px 0px #DDD2C0',
        'offset-sun': '4px 4px 0px #F29F05',
        'offset-deep': '4px 4px 0px #083463',
        'offset-sm': '3px 3px 0px #DDD2C0',
      },
    },
  },
  plugins: [],
} satisfies Config;
