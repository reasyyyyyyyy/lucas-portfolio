import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        concrete: {
          50:  '#e4dfd4',
          100: '#d8d3c8',
          200: '#cac5b9',
          300: '#b8b2a4',
          400: '#a39c8d',
          500: '#8a8276',
          700: '#605a4f',
        },
        mat: {
          DEFAULT: '#3a6b53',
          light:   '#457b60',
          600:     '#315c47',
          700:     '#2a4f3d',
          800:     '#1f3d2e',
          900:     '#162c22',
        },
        chalk: {
          DEFAULT: '#ffffff',
          cream:   '#eef2e6',
          mut:     '#8fae93',
        },
        ink: {
          onConcrete:    '#2b2b26',
          onConcreteMut: '#6b6456',
          onMat:         '#eef2e6',
          onMatMut:      '#8fae93',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
