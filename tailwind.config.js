/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFF7F6',
          100: '#D6EDEA',
          200: '#BFE5DB',
          300: '#9AD5CB',
          400: '#5CBDB4',
          500: '#128C89',
          600: '#0E7774',
          700: '#075B60',
          800: '#05494D',
          900: '#04383B',
        },
        ink: '#172D32',
        muted: '#777777',
        canvas: '#F8F7F2',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23, 45, 50, 0.04), 0 6px 18px rgba(23, 45, 50, 0.05)',
        'card-hover': '0 2px 4px rgba(23, 45, 50, 0.05), 0 12px 28px rgba(23, 45, 50, 0.08)',
        pop: '0 10px 30px rgba(7, 91, 96, 0.16)',
      },
      borderRadius: {
        card: '16px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.35)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        breathe: 'breathe 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
