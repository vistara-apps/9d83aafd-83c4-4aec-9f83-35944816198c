/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(224 12% 95%)',
        accent: 'hsl(160 70% 40%)',
        primary: 'hsl(220 80% 45%)',
        surface: 'hsl(220 15% 98%)',
        textPrimary: 'hsl(220 15% 15%)',
        textSecondary: 'hsl(220 15% 35%)',
        purple: {
          900: '#1a0b3d',
          800: '#2d1b69',
          700: '#4c2e91',
          600: '#6b46c1',
          500: '#8b5cf6',
          400: '#a78bfa',
        },
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
      },
      boxShadow: {
        card: '0 8px 24px hsla(220, 15%, 10%, 0.12)',
        glow: '0 0 20px rgba(139, 92, 246, 0.3)',
      },
      spacing: {
        lg: '20px',
        md: '12px',
        sm: '8px',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
