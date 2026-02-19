/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        menuPink: '#FADADD',   // Rosa de los dulces
        menuOrange: '#F3B36B', // Naranja de los saborines
        menuGreen: '#A8D5BA',  // Verde de las gomitas
        menuPurple: '#C5B4E3', // Morado de los datos
      },
    },
  },
  plugins: [],
}