/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#ffd700',
          dark: '#b8860b',
          dim: 'rgba(255,215,0,0.15)',
        },
      },
      animation: {
        'float-slow':       'float-slow 5s ease-in-out infinite',
        'float-slow-delay': 'float-slow-delay 5s ease-in-out 2.5s infinite',
        'float':            'float 3s ease-in-out infinite',
        'shimmer':          'shimmer 3s linear infinite',
        'pulse-glow':       'pulse-glow 2.5s ease-in-out infinite',
        'pulse-slow':       'pulse-slow 4s ease-in-out infinite',
        'pulse-slow-delay': 'pulse-slow-delay 4s ease-in-out 2s infinite',
        'sparkle':          'sparkle 3s ease-in-out infinite',
        'sparkle-delay':    'sparkle 3s ease-in-out 1.5s infinite',
        'spin-slow':        'spin-slow 20s linear infinite',
        'spin-slow-reverse':'spin-slow-reverse 25s linear infinite',
        'fade-in-up':       'fade-in-up 0.7s ease-out forwards',
        'fade-in':          'fade-in 1s ease-out forwards',
        'title':            'title 0.8s ease-out forwards',
        'bounce-slow':      'bounce-slow 2s ease-in-out infinite',
        'ping-slow':        'ping-slow 2s ease-in-out infinite',
        'confetti':         'confetti 4s linear infinite',
      },
      keyframes: {
        'shimmer': {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-20px) rotate(180deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-15px)' },
        },
        'float-slow-delay': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(15px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,215,0,0.3)' },
          '50%':       { boxShadow: '0 0 40px rgba(255,215,0,0.6)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.5' },
          '50%':       { opacity: '1' },
        },
        'pulse-slow-delay': {
          '0%, 100%': { opacity: '0.3' },
          '50%':       { opacity: '0.8' },
        },
        'sparkle': {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%':       { opacity: '1', transform: 'scale(1)' },
        },
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to':   { transform: 'rotate(360deg)' },
        },
        'spin-slow-reverse': {
          'from': { transform: 'rotate(360deg)' },
          'to':   { transform: 'rotate(0deg)' },
        },
        'fade-in-up': {
          'from': { opacity: '0', transform: 'translateY(24px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to':   { opacity: '1' },
        },
        'title': {
          '0%':   { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':       { transform: 'translateY(-10px)' },
        },
        'ping-slow': {
          '0%':   { transform: 'scale(1)', opacity: '0.3' },
          '50%':  { transform: 'scale(1.3)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
        'confetti': {
          '0%':   { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-100vh) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
