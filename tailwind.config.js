/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: '#0A0A0C',
        surface: '#141418',
        surface2: '#1C1C22',
        line: 'rgba(255,255,255,0.08)',
        accent: {
          DEFAULT: '#FFB020',
          soft: '#FFC53D',
          deep: '#F59E0B',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255,176,32,0.18), 0 18px 50px -20px rgba(255,176,32,0.35)',
        elevate: '0 30px 60px -32px rgba(0,0,0,0.75)',
        inset1: 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'radial-amber':
          'radial-gradient(60% 60% at 50% 0%, rgba(255,176,32,0.14), transparent 70%)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        pulseDot: 'pulseDot 2.4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.82)' },
        },
      },
    },
  },
  plugins: [],
}
