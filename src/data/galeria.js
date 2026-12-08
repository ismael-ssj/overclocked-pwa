// Imágenes de la Galería. Para agregar una: sube el archivo a /public/img y añade una entrada.
// TODO: confirma títulos y descripciones con tu equipo (son una propuesta).
import { escenarios } from "./mundo";

export const categorias = [
  { id: "todo", label: "Todo" },
  { id: "escenarios", label: "Escenarios" },
  { id: "personajes", label: "Personajes" },
];

export const imagenes = [
  ...escenarios.map((e) => ({ ...e, categoria: "escenarios" })),
  {
    id: "captura", categoria: "escenarios",
    src: "/img/escenario.jpg", w: 1599, h: 899,
    titulo: "Captura del juego",
    texto: "Plataformas metálicas con circuitos, cajas y piezas por recoger.",
    alt: "Captura de Overclocked: plataformas metálicas con circuitos verdes y turquesa",
  },
  {
    id: "protagonista", categoria: "personajes",
    src: "/img/galeria/personaje-protagonista.png", w: 1280, h: 720,
    titulo: "Protagonista",
    texto: "El héroe de armadura verde y visor naranja.",
    alt: "El protagonista, con armadura verde y visor naranja, de pie sobre el piso metálico",
  },
  {
    id: "dron", categoria: "personajes",
    src: "/img/galeria/personaje-dron.png", w: 1280, h: 720,
    titulo: "Dron",
    texto: "Enemigo básico: un dron flotante armado.",
    alt: "Un dron flotante de color azul con detalles naranjas y una estela luminosa",
  },
  {
    id: "golem", categoria: "personajes",
    src: "/img/galeria/personaje-golem.png", w: 1280, h: 720,
    titulo: "Golem de Acero",
    texto: "El jefe del juego, con un cristal de energía en el pecho.",
    alt: "El Golem de Acero, un coloso de piedra con un cristal azul en el pecho",
  },
  {
    id: "escena", categoria: "personajes",
    src: "/img/galeria/personajes-escena.png", w: 1280, h: 720,
    titulo: "Protagonista y enemigos",
    texto: "El protagonista frente al dron y al Golem de Acero.",
    alt: "El protagonista de pie frente a un dron flotante y al Golem de Acero sobre el piso metálico",
  },
];
