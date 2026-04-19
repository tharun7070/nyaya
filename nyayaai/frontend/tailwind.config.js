/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        saffron: {
          50:  '#fff8f0',
          100: '#ffefd6',
          200: '#ffd9a3',
          300: '#ffbe6a',
          400: '#ff9c2e',
          500: '#FF8C00',
          600: '#e07200',
          700: '#b85900',
          800: '#8f4400',
          900: '#6b3300',
        },
        india: {
          green: '#138808',
          saffron: '#FF9933',
          blue: '#000080',
          white: '#FFFFFF',
        },
        law: {
          dark: '#0f1117',
          card: '#1a1d27',
          border: '#2a2d3a',
          muted: '#6b7280',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'typing': 'typing 1.2s steps(3) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        typing: {
          '0%, 100%': { content: '●' },
          '33%': { content: '●●' },
          '66%': { content: '●●●' },
        }
      },
    },
  },
  plugins: [],
}
