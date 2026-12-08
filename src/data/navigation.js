// Fuente única de la navegación. Cambia aquí y se actualiza menú, rutas y páginas.
export const sections = [
  { path: "/",           label: "Inicio",     icon: "home",   title: "Overclocked" },
  { path: "/mundo",      label: "Mundo",      icon: "map",    title: "Mundo",      desc: "Historia, zonas y minijuegos por reparar." },
  { path: "/personajes", label: "Personajes", icon: "robot",  title: "Personajes", desc: "Conoce al robot y a quienes lo rodean." },
  { path: "/items",      label: "Items",      icon: "chip",   title: "Items",      desc: "Piezas, power-ups y coleccionables." },
  { path: "/logros",     label: "Logros",     icon: "medal",  title: "Logros",     desc: "Desafíos completados y recompensas." },
  { path: "/ranking",    label: "Ranking",    icon: "trophy", title: "Ranking",    desc: "Los mejores jugadores de Overclocked." },
  { path: "/galeria",    label: "Galería",    icon: "image",  title: "Galería",    desc: "Capturas y arte del juego." },
  { path: "/creditos",   label: "Créditos",   icon: "info",   title: "Créditos",   desc: "El equipo detrás del juego." },
];

// Rutas fuera del menú principal
export const extraRoutes = [
  { path: "/novedades", title: "Novedades", desc: "Actualizaciones, eventos y correcciones." },
  { path: "/login",     title: "Iniciar sesión", desc: "Entra para guardar tu progreso y aparecer en el ranking." },
  { path: "/perfil",    title: "Mi perfil", desc: "Tu progreso, logros y mejor puntuación." },
];

// Atajos de la barra inferior en móvil (máx. 4 + botón "Más")
export const bottomNav = ["/", "/mundo", "/ranking", "/perfil"];
