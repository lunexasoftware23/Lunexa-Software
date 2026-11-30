/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './plugins/**/*.{js,ts}',
    './app.{js,ts,vue}',
    './App.{js,ts,vue}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          darkest: '#030712',
          navy: '#060B18',
          card: '#0B132B',
          cardLight: '#111D3D',
          border: 'rgba(56, 189, 248, 0.15)',
          borderHover: 'rgba(56, 189, 248, 0.5)',
          electric: '#0066FF',
          neon: '#00D4FF',
          cyan: '#38BDF8',
          glow: 'rgba(0, 212, 255, 0.25)',
          textMuted: '#94A3B8'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace']
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(0, 212, 255, 0.2)',
        'glow-md': '0 0 25px rgba(0, 212, 255, 0.35)',
        'glow-lg': '0 0 45px rgba(0, 212, 255, 0.45)',
        'glow-electric': '0 0 35px rgba(0, 102, 255, 0.4)',
        'card-glow': '0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 212, 255, 0.1)'
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' }
        }
      }
    }
  },
  plugins: []
}
