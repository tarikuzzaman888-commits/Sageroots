import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{tsx,ts}', './components/**/*.{tsx,ts}'],
  theme: {
    extend: {
      colors: {
        dark: '#052010',
        dark2: '#083018',
        dark3: '#0B4020',
        green: {
          DEFAULT: '#16A34A',
          2: '#22C55E',
          l: '#DCFCE7',
        },
        off: '#F0FDF4',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config

