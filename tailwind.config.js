/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cosmic: {
          900: '#04060d',
          800: '#0a1020',
          700: '#111a33'
        }
      },
      boxShadow: {
        halo: '0 0 0 1px rgba(153,197,255,0.2), 0 0 24px rgba(99,171,255,0.25)'
      },
      animation: {
        breathe: 'breathe 3.4s ease-in-out infinite'
      },
      keyframes: {
        breathe: {
          '0%, 100%': { boxShadow: '0 0 0 1px rgba(153,197,255,0.15), 0 0 10px rgba(99,171,255,0.12)' },
          '50%': { boxShadow: '0 0 0 1px rgba(153,197,255,0.45), 0 0 24px rgba(99,171,255,0.4)' }
        }
      }
    }
  },
  plugins: []
};
