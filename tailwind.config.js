// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#00a8ff', light: '#33b9ff', dark: '#0088cc', foreground: '#ffffff' },
        secondary: { DEFAULT: '#f1f5f9', foreground: '#1e293b' },
        background: { DEFAULT: '#f0f9ff', dark: '#0f172a' },
        foreground: { DEFAULT: '#0f172a', dark: '#f8fafc' },
        card: { DEFAULT: '#ffffff', dark: '#1e293b' },
        border: { DEFAULT: '#e2e8f0', dark: '#334155' },
        muted: { DEFAULT: '#f8fafc', foreground: '#64748b' },
        destructive: '#ef4444',
        success: '#22c55e',
        warning: '#f59e0b',
        gold: '#ffd700',
        'gold-light': '#ffed4e',
        obsidian: '#0a0a12',
      },
      borderRadius: { 
        DEFAULT: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 2px 10px rgba(0, 0, 0, 0.03)',
        elevated: '0 8px 30px rgba(0, 0, 0, 0.08)',
        glow: '0 0 20px rgba(255, 215, 0, 0.3)',
        'glow-hover': '0 0 35px rgba(255, 215, 0, 0.5)',
      },
      animation: {
        'gradient-shift': 'gradientShift 15s ease infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.3s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        fadeInUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)' },
          '50%': { boxShadow: '0 0 35px rgba(255, 215, 0, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}