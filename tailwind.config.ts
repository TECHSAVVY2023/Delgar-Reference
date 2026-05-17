import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      fontFamily: {
        'barlow-condensed': ['"Barlow Condensed"', 'sans-serif'],
      },
      animation: {
        // existing
        'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
        'slide-in-down': 'slideInDown 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'bounce-slow': 'bounceSlow 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        // new
        'slide-up': 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'expand-x': 'expandX 0.5s ease both',
        'scale-in': 'scaleIn 0.9s cubic-bezier(0.16,1,0.3,1) both',
        'spin-slow': 'spin 12s linear infinite',
        'spin-reverse': 'spin 20s linear infinite reverse',
      },
      keyframes: {
        // existing
        fadeInLeft: {
          from: { opacity: '0', transform: 'translateX(-30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideInDown: {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(173,216,230,0.6), 0 25px 50px -12px rgba(0,0,0,0.25)',
          },
          '50%': {
            boxShadow: '0 0 30px rgba(173,216,230,0.9), 0 25px 50px -12px rgba(0,0,0,0.25)',
          },
        },
        // new
        slideUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        expandX: {
          from: { opacity: '0', transform: 'scaleX(0)' },
          to: { opacity: '1', transform: 'scaleX(1)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.85)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
} satisfies Config