import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        'surface-inset': 'var(--surface-inset)',
        foreground: 'var(--ink)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--ink)',
        },
        muted: {
          DEFAULT: 'var(--surface-inset)',
          foreground: 'var(--ink-muted)',
        },
        border: 'var(--border)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: '#ffffff',
        },
        teal: 'var(--teal)',
        ochre: 'var(--ochre)',
        'header-bg': 'var(--header-bg)',
        'stage-bg': 'var(--stage-bg)',
      },
      fontFamily: {
        sans: ['var(--font-bangla)', 'Georgia', 'serif'],
        en: ['Georgia', 'Times New Roman', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
