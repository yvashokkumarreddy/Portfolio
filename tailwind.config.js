/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: 'rgb(var(--c-base) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        edge: 'rgb(var(--c-edge) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        amber: {
          DEFAULT: 'rgb(var(--c-amber) / <alpha-value>)',
          dim: '#8A6A2C',
        },
        mint: {
          DEFAULT: 'rgb(var(--c-mint) / <alpha-value>)',
          dim: '#2F7A67',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(138,147,166,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(138,147,166,0.06) 1px, transparent 1px)',
      },
      backgroundSize: { grid: '40px 40px' },
      keyframes: {
        blink: { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
