import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0D12',
        slatecard: '#121C2C',
        ivory: '#EDE9E1',
        muted: '#9CA3AE',
        ambercinema: '#D49A4A',
        cobaltgrade: '#0C4A87',
        creditgold: '#E6CF3A'
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        credit: ['var(--font-credit)', 'serif'],
        tamil: ['var(--font-tamil)', 'serif']
      }
    }
  },
  plugins: []
};

export default config;
