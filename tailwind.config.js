/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Color Turquesa extraído del logo 477 Studio
        primary: "#00E0C6", 
        // Negro puro (o muy oscuro) para el fondo
        secondary: "#050505", 
        // Color para textos secundarios (gris claro)
        accent: "#9CA3AF",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }, // Asegura una fuente limpia
      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          "2xl": "1280px",
        },
      },
    },
  },
  plugins: [],
}