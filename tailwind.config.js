/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        papel: '#f7f2e8',
        crema: '#fcfaf5',
        gris: '#6b6459',
        borde: '#e6ddcc',
        tinta: {
          DEFAULT: '#1f3a5f',
          claro: '#dbe4ef',
        },
        vino: '#9b2c3a',
        oro: '#e9c46a',
      },
      fontFamily: {
        titulo: ['Lora', 'serif'],
        texto: ['"Work Sans"', 'sans-serif'],
      },
      boxShadow: {
        suave: '0 4px 20px rgba(31, 58, 95, 0.08)',
      },
      keyframes: {
        aparecer: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        aparecer: 'aparecer 0.35s ease-out',
      },
    },
  },
  plugins: [],
};
