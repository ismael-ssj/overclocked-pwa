// Logros del juego. Cada uno se calcula con el progreso real del jugador (users/{uid}/levels/*).
// Edita títulos y descripciones aquí. TODO: confirma los nombres con tu equipo.
import { LEVEL_ORDER } from "../firebase";

const nivel = (datos, id) => datos?.levels.find((l) => l.levelId === id);
const superado = (id) => (datos) => Boolean(nivel(datos, id)?.completed);
const pistaNivel = (id) => (datos) =>
  nivel(datos, id) ? "Lo has empezado, pero aún no lo completas" : "Todavía no has jugado este nivel";

export const logros = [
  {
    id: "tutorial", categoria: "Historia", icono: "medal",
    titulo: "Primeros pasos", descripcion: "Completa el nivel tutorial.",
    desbloqueado: superado("tutorial"), pista: pistaNivel("tutorial"),
  },
  {
    id: "nivel-1", categoria: "Historia", icono: "medal",
    titulo: "Camino despejado", descripcion: "Supera el Nivel 1.",
    desbloqueado: superado("level_1"), pista: pistaNivel("level_1"),
  },
  {
    id: "nivel-2", categoria: "Historia", icono: "medal",
    titulo: "Sistema restaurado", descripcion: "Supera el Nivel 2.",
    desbloqueado: superado("level_2"), pista: pistaNivel("level_2"),
  },
  {
    id: "sin-dano", categoria: "Desafío", icono: "trophy",
    titulo: "Intocable", descripcion: "Pasa el juego completo sin recibir daño.",
    // Requiere que el juego guarde el daño recibido por nivel (ver README): damageTaken / noDamage
    desbloqueado: (datos) =>
      LEVEL_ORDER.every((id) => { const n = nivel(datos, id); return Boolean(n?.completed) && n.sinDano === true; }),
    pista: (datos) => {
      const conDato = LEVEL_ORDER.some((id) => typeof nivel(datos, id)?.sinDano === "boolean");
      if (!conDato) return null;
      const limpios = LEVEL_ORDER.filter((id) => nivel(datos, id)?.completed && nivel(datos, id)?.sinDano === true).length;
      return `${limpios} de ${LEVEL_ORDER.length} niveles superados sin daño`;
    },
  },
];
