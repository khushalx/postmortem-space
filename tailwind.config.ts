import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: 'var(--bg-void)',
        surface: 'var(--bg-surface)',
        'border-subtle': 'var(--border-subtle)',
        'border-strong': 'var(--border-strong)',
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted: 'var(--text-muted)',
        accent: 'var(--accent-blue)',
        'doc-bg': 'var(--doc-bg)',
        'doc-text': 'var(--doc-text)',
        'doc-secondary': 'var(--doc-secondary)',
        'doc-border': 'var(--doc-border)',
        'doc-rule': 'var(--doc-rule)',
      },
      fontFamily: {
        mono: ['var(--font-mono)'],
        sans: ['var(--font-sans)'],
      },
      animation: {
        'terminal-blink': 'terminal-blink 1.6s ease-in-out infinite',
        'line-reveal': 'line-reveal 2s ease-out forwards',
        'text-reveal': 'text-reveal 3.2s steps(13, end) infinite',
        'sequence-fade': 'sequence-fade 6s ease-in-out infinite',
      },
      keyframes: {
        'terminal-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        'line-reveal': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        'text-reveal': {
          '0%': { width: '0ch' },
          '72%, 100%': { width: '13ch' },
        },
        'sequence-fade': {
          '0%, 18%': { opacity: '0' },
          '28%, 70%': { opacity: '1' },
          '100%': { opacity: '0.35' },
        },
      },
    },
  },
  plugins: [],
}

export default config
