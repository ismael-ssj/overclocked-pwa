// Contenido de la sección Personajes. Edita aquí textos, nombres y animaciones.
// TODO: confirma los nombres y descripciones con tu equipo (los textos son una propuesta).
//
// Cada animación es una tira horizontal en /public/img/personajes/:
//   file = archivo · frames = cuadros · cw/ch = tamaño de UN cuadro (px) · fps = velocidad
// escala/escalaMovil = aumento del pixel art (entero para que se vea nítido)
// alto/altoMovil = altura del escenario (px)

export const personajes = [
  {
    id: "protagonista",
    rol: "protagonista",
    rolEtiqueta: "Protagonista",
    nombre: "Protagonista", // TODO: nombre real del personaje
    descripcion:
      "El héroe de Overclocked y el personaje que controlas tú. Con armadura verde y visor naranja, recorre el mundo esquivando peligros para reparar los minijuegos averiados.",
    habilidades: [
      "Corre y salta entre plataformas",
      "Se impulsa con un dash propulsado",
      "Dispara para abrirse paso",
    ],
    escala: 5, escalaMovil: 4, alto: 290, altoMovil: 250,
    inicial: "run",
    animaciones: [
      { id: "run",     label: "Correr",          file: "player-run.png",     frames: 8, cw: 32, ch: 30, fps: 12 },
      { id: "rungun",  label: "Correr armado",   file: "player-rungun.png",  frames: 8, cw: 32, ch: 30, fps: 12 },
      { id: "dash",    label: "Impulso",         file: "player-dash.png",    frames: 7, cw: 32, ch: 28, fps: 14 },
      { id: "jump",    label: "Salto",           file: "player-jump.png",    frames: 7, cw: 32, ch: 34, fps: 9 },
      { id: "jumpgun", label: "Salto armado",    file: "player-jumpgun.png", frames: 7, cw: 32, ch: 34, fps: 9 },
      { id: "idle",    label: "Reposo",          file: "player-idle.png",    frames: 1, cw: 32, ch: 34, fps: 1 },
    ],
  },
  {
    id: "dron",
    rol: "enemigo",
    rolEtiqueta: "Enemigo básico",
    nombre: "Dron",
    descripcion:
      "Un dron flotante armado que vigila el camino y dispara contra quien se acerque. Es el enemigo más común del juego.",
    habilidades: [
      "Vuela hacia adelante y hacia atrás",
      "Dispara con tres patrones distintos",
      "Se destruye al recibir daño",
    ],
    escala: 5, escalaMovil: 4, alto: 270, altoMovil: 240,
    inicial: "idle",
    animaciones: [
      { id: "idle",    label: "Reposo",    file: "drone-idle.png",    frames: 4,  cw: 45, ch: 35, fps: 8 },
      { id: "forward", label: "Adelante",  file: "drone-forward.png", frames: 4,  cw: 45, ch: 35, fps: 8 },
      { id: "back",    label: "Atrás",     file: "drone-back.png",    frames: 4,  cw: 45, ch: 35, fps: 8 },
      { id: "fire1",   label: "Disparo 1", file: "drone-fire1.png",   frames: 16, cw: 45, ch: 35, fps: 16 },
      { id: "fire2",   label: "Disparo 2", file: "drone-fire2.png",   frames: 16, cw: 45, ch: 35, fps: 16 },
      { id: "fire3",   label: "Disparo 3", file: "drone-fire3.png",   frames: 16, cw: 45, ch: 35, fps: 16 },
      { id: "death",   label: "Destruido", file: "drone-death.png",   frames: 8,  cw: 45, ch: 35, fps: 8 },
    ],
  },
  {
    id: "golem",
    rol: "jefe",
    rolEtiqueta: "Jefe",
    nombre: "Golem de Acero",
    descripcion:
      "El jefe del juego. Un coloso de piedra y acero con un cristal de energía en el pecho. Golpea con su brazo, lanza su puño y puede convertirse en una roca para rodar contra el jugador.",
    habilidades: [
      "Golpea con el brazo extendido",
      "Lanza su puño como proyectil",
      "Se transforma en roca y rueda",
      "Carga energía en su cristal",
      "Se desmorona al ser derrotado",
    ],
    escala: 4, escalaMovil: 3, alto: 370, altoMovil: 290,
    inicial: "idle",
    animaciones: [
      { id: "idle",    label: "Reposo",       file: "golem-idle.png",    frames: 4,  cw: 73, ch: 73, fps: 6 },
      { id: "energy",  label: "Energía",      file: "golem-energy.png",  frames: 8,  cw: 73, ch: 73, fps: 8 },
      { id: "punch",   label: "Puñetazo",     file: "golem-punch.png",   frames: 9,  cw: 73, ch: 73, fps: 9 },
      { id: "fist",    label: "Puño volador", file: "golem-fist.png",    frames: 7,  cw: 73, ch: 73, fps: 8 },
      { id: "roll",    label: "Roca",         file: "golem-roll.png",    frames: 8,  cw: 73, ch: 73, fps: 8 },
      { id: "crystal", label: "Cristal",      file: "golem-crystal.png", frames: 7,  cw: 73, ch: 73, fps: 7 },
      { id: "move",    label: "Movimiento",   file: "golem-move.png",    frames: 10, cw: 73, ch: 73, fps: 8 },
      { id: "death",   label: "Derrota",      file: "golem-death.png",   frames: 14, cw: 73, ch: 73, fps: 8 },
    ],
  },
];
