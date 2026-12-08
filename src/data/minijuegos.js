// Minijuegos que el protagonista debe reparar, y el item asociado a cada uno.
// Se usa en el Inicio (sección "Minijuegos por reparar") y en la página Items.
export const minijuegos = [
  {
    id: "cables",
    nombre: "Cables",
    descripcion: "Conectar cables del mismo color contra reloj, mientras algunos conectores cambian de lugar.",
    item: { id: "pista-de-cobre", nombre: "Pista de cobre", efecto: "Más velocidad", icono: "cobre" },
  },
  {
    id: "luces",
    nombre: "Secuencia de luces",
    descripcion: "Memorizar y repetir una secuencia que se alarga cada ronda.",
    item: { id: "condensador", nombre: "Condensador", efecto: "+1 de vida", icono: "condensador" },
  },
  {
    id: "placa",
    nombre: "Reparación de placa",
    descripcion: "Buscar fallas con el multímetro y arreglarlas con cautín, aire caliente o pinzas.",
    item: { id: "chips-y-reguladores", nombre: "Chips y reguladores", efecto: "Disparo más rápido y mejor salto", icono: "chip" },
  },
];
