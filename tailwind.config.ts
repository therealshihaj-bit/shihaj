import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#F3EFE8',
          warm: '#EAE0CF',
          card: '#FBFAF9',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          muted: '#525252',
          subtle: '#737373',
        },
        accent: {
          DEFAULT: '#E84A10',
          hover: '#D4300E',
          bright: '#FF5A1F',
          soft: '#FCE6DD',
        },
        rule: {
          DEFAULT: '#DDD5C7',
          dark: '#262626',
        },
      },
      fontFamily: {
        sans: ['var(--font-urbanist)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-instrument)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        editorial: '-0.03em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
