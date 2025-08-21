/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 0.6 },
          '100%': { transform: 'scale(2.5)', opacity: 0 }
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out both',
        ripple: 'ripple 600ms ease-out',
        'shimmer': 'shimmer 2s linear infinite'
      },
      colors: {
        ocean: '#1E3A8A',
        gold: '#F59E0B',
        emerald: '#10B981',
        soft: '#FEFEFE',
        charcoal: '#1F2937',
        accent: '#8B5CF6',
        coral: '#F97316'
      }
    }
  },
  plugins: []
}


