/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        circuit: "#0B1F1A",   // fondo principal (placa oscura)
        panel: "#12302A",     // superficies
        edge: "#1F4A40",      // bordes de panel
        lime: "#9BE000",      // color principal
        cyan: "#4FC3C7",      // acento secundario
        amber: "#F5A623",     // coleccionables / botones de acción
        mist: "#BFE3E0",      // texto claro / fondo turquesa
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', "monospace"],
        body: ['"Chakra Petch"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
