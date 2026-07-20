import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050506',
          925: '#08090b',
          900: '#0b0c0f',
          800: '#101116',
          700: '#14151b',
          600: '#1c1e26',
          500: '#262933',
          400: '#3a3d48',
          300: '#6b6f7c',
          200: '#a4a8b5',
          100: '#d5d7de',
          50: '#f4f5f8',
        },
        brand: {
          50: '#fff4ec',
          100: '#ffe4d1',
          200: '#ffc39c',
          300: '#ff9c5c',
          400: '#ff7a2b',
          500: '#ff5c00',
          600: '#e64a00',
          700: '#b83900',
          800: '#8a2c00',
          900: '#5c1e00',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-2xl': ['clamp(3.5rem, 10vw, 9rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'display-xl': ['clamp(2.75rem, 7vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2rem, 4.5vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      backdropBlur: { xs: '2px' },
      boxShadow: {
        glow: '0 0 60px -10px rgba(255,92,0,0.55)',
        soft: '0 20px 60px -20px rgba(0,0,0,0.5)',
        card: '0 30px 80px -30px rgba(0,0,0,0.6)',
      },
      animation: {
        'gradient-shift': 'gradientShift 12s ease infinite',
        marquee: 'marquee 40s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gradientShift: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
