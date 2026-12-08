export const MINIJUEGOS_DATA = [
  {
    id: "minijuego1",
    etiqueta: "Minijuego 1",
    nombre: "Cables",
    deQueTrata:
      "Conectar cables del mismo color contra reloj, mientras algunos conectores cambian de lugar.",
    imagen: "/img/minijuegos/cables.jpg",
    alt: "Captura del minijuego Cables con conexiones de colores y temporizador",
    item: {
      nombre: "Pista de cobre",
      efecto: "más velocidad",
    },
    acento: "lime",
  },
  {
    id: "minijuego2",
    etiqueta: "Minijuego 2",
    nombre: "Secuencia de luces",
    deQueTrata:
      "Memorizar y repetir una secuencia que se alarga cada ronda.",
    imagen: "/img/minijuegos/secuencia-luces.jpg",
    alt: "Captura del minijuego Secuencia de luces con nodos iluminados por ronda",
    item: {
      nombre: "Condensador",
      efecto: "+1 de vida",
    },
    acento: "cyan",
  },
  {
    id: "minijuego3",
    etiqueta: "Minijuego 3",
    nombre: "Reparación de placa",
    deQueTrata:
      "Buscar fallas con el multímetro y arreglarlas con cautín, aire caliente o pinzas.",
    imagen: "/img/minijuegos/reparacion-placa.jpg",
    alt: "Captura del minijuego Reparación de placa mostrando pistas, herramientas y diagnóstico",
    item: {
      nombre: "Chips y reguladores",
      efecto: "disparo más rápido y mejor salto",
    },
    acento: "amber",
  },
];

export const ITEMS_DATA = MINIJUEGOS_DATA.map((mj) => ({
  id: `${mj.id}-item`,
  nombre: mj.item.nombre,
  efecto: mj.item.efecto,
  origenEtiqueta: mj.etiqueta,
  origenNombre: mj.nombre,
  acento: mj.acento,
}));
