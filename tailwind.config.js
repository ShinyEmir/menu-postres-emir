/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // AQUÍ AGREGAMOS LA FUENTE
      fontFamily: {
        sweet: ['"Lilita One"', 'cursive'],
      },
      colors: {
        menuPink: '#FADADD',
        menuOrange: '#F3B36B',
        menuGreen: '#A8D5BA',
        menuPurple: '#C5B4E3',
      },
    },
  },
  plugins: [],
}