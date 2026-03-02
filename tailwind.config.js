// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      keyframes: {
        'gradient-flow': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      animation: {
        'gradient-flow': 'gradient-flow 3s linear infinite',
      },
    },
  },
}