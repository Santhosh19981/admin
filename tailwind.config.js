/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1E3A8A', 50: '#EFF4FF', 100: '#D1E0FF', 200: '#A3C0FF', 300: '#6A9BFF', 400: '#3370FF', 500: '#1E3A8A', 600: '#1a3278', 700: '#152A65', 800: '#102053', 900: '#0B1640' },
        secondary: { DEFAULT: '#10B981', 50: '#ECFDF5', 100: '#D1FAE5', 500: '#10B981', 600: '#059669', 700: '#047857' },
        accent: { DEFAULT: '#F59E0B', 50: '#FFFBEB', 100: '#FEF3C7', 500: '#F59E0B', 600: '#D97706' },
        dark: { DEFAULT: '#111827', 800: '#1F2937', 900: '#111827' }
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      boxShadow: { glass: '0 8px 32px 0 rgba(31,38,135,0.15)', card: '0 4px 24px rgba(0,0,0,0.08)' },
      animation: { 'fade-in': 'fadeIn 0.3s ease-in-out', 'slide-up': 'slideUp 0.4s ease-out', 'pulse-slow': 'pulse 3s infinite' },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } }
      }
    }
  },
  plugins: []
};
