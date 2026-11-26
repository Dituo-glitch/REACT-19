import colors from 'tailwindcss/colors';

// PALETA DE LA APP: cambia solo estas líneas para cambiar los colores.
// Opciones: slate, gray, zinc, neutral, stone, red, orange, amber, yellow, lime,
// green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: colors.red,        // barra, botones, títulos, gráfico, fondos claros
        success: colors.emerald,  // "Pagado" y avisos de éxito
        warning: colors.orange,   // "Pendiente"
        danger: colors.rose,      // borrar y errores
        neutral: colors.stone,    // textos y bordes grises (gris cálido)
      },
    },
  },
  plugins: [],
};
