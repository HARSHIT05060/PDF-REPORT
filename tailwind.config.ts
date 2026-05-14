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
        shell: '#0F1117',
        form: {
          bg: '#161B22',
          fieldBg: '#1E2530',
          border: '#2D3748',
          borderFocus: '#2563EB',
          header: '#374151',
        },
        paper: {
          bg: '#F5F4F0',
          text: '#1A1A2E',
        },
        primary: '#2563EB',
        secondary: '#F59E0B',
        error: '#EF4444',
        darkText: '#E8EAF0',
        divider: '#1E2530',
      },
      fontFamily: {
        mono: ['var(--font-dm-mono)', 'monospace'],
        sans: ['var(--font-inter)', 'sans-serif'],
        title: ['var(--font-playfair)', 'serif'],
        serif: ['var(--font-source-serif)', 'serif'],
      },
      boxShadow: {
        paper: '0 4px 24px rgba(0,0,0,0.15)',
        glow: '0 0 0 2px rgba(37, 99, 235, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;
