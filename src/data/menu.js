// Estructura del menú principal. Se arma con las secciones de navigation.js
// (los nombres y rutas salen de allí). "Mundo" agrupa tres secciones en un desplegable.
import { sections } from "./navigation";

const porRuta = Object.fromEntries(sections.map((s) => [s.path, s]));
const ruta = (p) => porRuta[p];

export const menu = [
  ruta("/"),
  { ...ruta("/mundo"), hijos: ["/peligros", "/items", "/galeria"].map(ruta).filter(Boolean) },
  ruta("/personajes"),
  ruta("/logros"),
  ruta("/ranking"),
  ruta("/creditos"),
].filter(Boolean);
