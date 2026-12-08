import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Si falta la configuración, la web sigue funcionando y el formulario avisa.
export const firebaseReady = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
export const app = firebaseReady ? initializeApp(config) : null;
export const auth = app ? getAuth(app) : null;

// Orden de los niveles del juego (mismo que usa la app del juego)
export const LEVEL_ORDER = ["tutorial", "level_1", "level_2"];
export const LEVEL_NAMES = { tutorial: "Tutorial", level_1: "Nivel 1", level_2: "Nivel 2" };

// ¿Se superó el nivel sin recibir daño? true / false, o null si el juego no registra ese dato.
// Acepta cualquiera de estos campos en users/{uid}/levels/{levelId}:
//   noDamage o flawless (booleano)  ·  damageTaken o hitsTaken (número; 0 = sin daño)
function sinDanoDe(d) {
  if (typeof d.noDamage === "boolean") return d.noDamage;
  if (typeof d.flawless === "boolean") return d.flawless;
  if (typeof d.damageTaken === "number") return d.damageTaken === 0;
  if (typeof d.hitsTaken === "number") return d.hitsTaken === 0;
  return null;
}

// Lee el progreso del jugador:
//   users/{uid}                   -> email, totalScore, unlockedLevelIndex
//   users/{uid}/levels/{levelId}  -> bestScore, completed, bestTimeSeconds, coinsCollected, enemiesDefeated
export async function getUserScores(uid, levelOrder = LEVEL_ORDER) {
  if (!app) {
    const e = new Error("Firebase no configurado");
    e.code = "auth/not-configured";
    throw e;
  }
  // Se importa aquí para no cargar Firestore en la página de inicio
  const { getFirestore, doc, getDoc, collection, getDocs } = await import("firebase/firestore");
  const db = getFirestore(app);

  const [userSnap, levelsSnap] = await Promise.all([
    getDoc(doc(db, "users", uid)),
    getDocs(collection(db, "users", uid, "levels")),
  ]);

  const levels = levelsSnap.docs.map((d) => {
    const data = d.data();
    return {
      levelId: data.levelId ?? d.id,
      bestScore: data.bestScore ?? 0,
      completed: data.completed ?? false,
      bestTimeSeconds: data.bestTimeSeconds ?? 0,
      coinsCollected: data.coinsCollected ?? 0,
      enemiesDefeated: data.enemiesDefeated ?? 0,
      sinDano: sinDanoDe(data),
    };
  });

  levels.sort((a, b) => {
    const ia = levelOrder.indexOf(a.levelId);
    const ib = levelOrder.indexOf(b.levelId);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

  const u = userSnap.exists() ? userSnap.data() : {};
  return {
    email: u.email ?? auth?.currentUser?.email ?? "",
    totalScore: u.totalScore ?? 0,
    unlockedLevelIndex: u.unlockedLevelIndex ?? 0,
    levels,
  };
}

// ───────────────────────── RANKING ─────────────────────────
// Los jugadores se leen de esta colección, ordenados por "totalScore".
// Si el equipo crea una colección pública solo con nombre y puntos (recomendado para no
// exponer correos), basta con cambiar el nombre aquí.
export const RANKING_COLLECTION = "users";

// Campos donde puede venir el nombre del jugador (se usa el primero que exista)
const CAMPOS_NOMBRE = ["displayName", "username", "userName", "nombre", "name", "nickname", "playerName"];

// "ismael.n@gmail.com" -> "ism•••"  (nunca se muestra el correo completo)
function ocultarCorreo(email) {
  const local = String(email).split("@")[0];
  return local.length <= 3 ? `${local.slice(0, 1)}•••` : `${local.slice(0, 3)}•••`;
}

function nombreJugador(u) {
  for (const campo of CAMPOS_NOMBRE) {
    if (typeof u[campo] === "string" && u[campo].trim()) return u[campo].trim();
  }
  return u.email ? ocultarCorreo(u.email) : "Jugador";
}

// Devuelve [{ uid, nombre, totalScore, unlockedLevelIndex }] de mayor a menor puntuación.
// Solo entran quienes ya tienen puntos (totalScore > 0), es decir, quienes han jugado.
export async function getRanking(max = 50) {
  if (!app) {
    const e = new Error("Firebase no configurado");
    e.code = "auth/not-configured";
    throw e;
  }
  const { getFirestore, collection, query, where, orderBy, limit, getDocs } = await import("firebase/firestore");
  const db = getFirestore(app);
  const q = query(
    collection(db, RANKING_COLLECTION),
    where("totalScore", ">", 0),
    orderBy("totalScore", "desc"),
    limit(max)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const u = d.data();
    return {
      uid: d.id,
      nombre: nombreJugador(u),
      totalScore: Number(u.totalScore) || 0,
      unlockedLevelIndex: Number(u.unlockedLevelIndex) || 0,
    };
  });
}
