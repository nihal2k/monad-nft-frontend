/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neonYellow: '#f7ff6f',
        neonBlue: '#00eaff',
        neonPink: '#ff3cff',
      },
      boxShadow: {
        neon: '0 0 10px rgba(255,60,255,0.6), 0 0 20px rgba(0,234,255,0.4)',
        neonButton: '0 0 8px rgba(247,255,111,0.6)',
      },
      animation: {
        glow: 'glow 2s ease-in-out infinite alternate',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { textShadow: '0 0 6px #ff3cff, 0 0 12px #00eaff' },
          '100%': { textShadow: '0 0 16px #ff3cff, 0 0 24px #00eaff' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}
