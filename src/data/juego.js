// Contenido de la landing. Edita aquí los textos sin tocar los componentes.
// TODO: reemplaza los textos de ejemplo por los reales del juego.

export const juego = {
  nombre: "Overclocked",
  tagline:
    "Un robot avanza entre obstáculos para reparar los minijuegos que se averiaron en su mundo.",
apkUrl: "/downloads/Overclocked.zip", // o la URL de GitHub Releases

  stats: [
    { valor: "2D", etiqueta: "Videojuego" },
    { valor: "Android", etiqueta: "App móvil" },
    { valor: "PWA", etiqueta: "Instalable" },
  ],

  sinopsis: [
    "En un mundo hecho de circuitos y placas, los minijuegos que mantenían todo en funcionamiento se han averiado. Sin ellos, el lugar se apaga poco a poco.",
    "Un pequeño robot, con energía desbordada y al límite de su velocidad, es el único que puede recorrer el camino. Debe avanzar, superar los obstáculos y reparar cada minijuego antes de que sea demasiado tarde.",
  ],

  mision: [
    { titulo: "Avanza", texto: "Recorre el mundo de izquierda a derecha sin detenerte." },
    { titulo: "Esquiva", texto: "Salta trampas, plataformas y enemigos que bloquean el camino." },
    { titulo: "Repara", texto: "Encuentra los minijuegos averiados y vuelve a ponerlos en marcha." },
    { titulo: "Compite", texto: "Sube tu puntuación al ranking y mide tu nivel contra otros." },
  ],

  // TODO: sustituir por los minijuegos reales del proyecto
  minijuegos: [
    { nombre: "Minijuego 01", texto: "Descripción breve de lo que hay que reparar y cómo se juega." },
    { nombre: "Minijuego 02", texto: "Descripción breve de lo que hay que reparar y cómo se juega." },
    { nombre: "Minijuego 03", texto: "Descripción breve de lo que hay que reparar y cómo se juega." },
  ],

  novedades: [
    { titulo: "Actualización 1.0", texto: "Primer lanzamiento con los primeros niveles.", fecha: "Oct 2026" },
    { titulo: "Nuevo minijuego", texto: "Un minijuego más listo para reparar.", fecha: "Oct 2026" },
  ],

  // Vista previa: el ranking real llegará desde Firebase
  rankingVista: [
    { nombre: "Jugador 01", puntos: 4200 },
    { nombre: "Jugador 02", puntos: 3650 },
    { nombre: "Jugador 03", puntos: 3100 },
  ],
};
