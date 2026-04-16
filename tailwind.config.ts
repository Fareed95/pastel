import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'cormorant': 'var(--font-cormorant)',
        'dm-sans': 'var(--font-dm-sans)',
      },
      colors: {
        gold: 'var(--gold)',
        charcoal: 'var(--charcoal)',
        cream: 'var(--cream)',
        'light-gray': 'var(--light-gray)',
        silver: 'var(--silver)',
        'rose-gold': 'var(--rose-gold)',
        'deep-plum': 'var(--deep-plum)',
      },
    },
  },
  plugins: [],
}
export default config
