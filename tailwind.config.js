/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'nunito': ['Nunito', 'sans-serif'],
      },
      animation: {
        'cooking': 'cooking 2s ease-in-out infinite',
        'steam': 'steam 3s ease-in-out infinite',
        'sizzle': 'sizzle 1s ease-in-out infinite',
      },
      keyframes: {
        cooking: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        steam: {
          '0%': { transform: 'translateY(0px) scale(1)', opacity: '0.8' },
          '100%': { transform: 'translateY(-20px) scale(1.2)', opacity: '0' },
        },
        sizzle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}