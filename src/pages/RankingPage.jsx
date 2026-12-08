import PageHeader from "../components/PageHeader";
import { useRanking } from "../hooks/useRanking";
import { useAuth } from "../context/AuthContext";
import { LEVEL_ORDER, LEVEL_NAMES } from "../firebase";

const num = (n) => Number(n ?? 0).toLocaleString("es-MX");
const nivel = (i) => { const id = LEVEL_ORDER[i]; return LEVEL_NAMES[id] ?? id ?? `Nivel ${i}`; };
const hora = (t) => new Date(t).toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });

// Color del número de posición: oro, plata y bronce para el podio
const colorPuesto = ["text-amber", "text-mist", "text-orange-400"];

function Mensaje({ titulo, texto, children }) {
  return (
    <div className="panel p-6 sm:p-8">
      <h2 className="font-pixel text-sm leading-relaxed text-lime">{titulo}</h2>
      <p className="mt-3 max-w-prose text-mist/85">{texto}</p>
      {children && <div className="mt-5 flex flex-col gap-3 sm:flex-row">{children}</div>}
    </div>
  );
}

export default function RankingPage() {
  const { status, rows, error, at, fromCache, user, recargar } = useRanking(50);
  const { openAuth } = useAuth();

  let contenido;
  if (status === "loading") {
    contenido = (
      <div className="panel p-4" aria-busy="true" aria-label="Cargando ranking">
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className="mb-2 h-12 animate-pulse bg-edge/60 last:mb-0" />)}
      </div>
    );
  } else if (status === "error") {
    if (error === "permission-denied" && !user) {
      contenido = (
        <Mensaje titulo="Inicia sesión para ver el ranking" texto="El ranking es para jugadores registrados. Entra con tu cuenta o crea una nueva.">
          <button type="button" className="btn btn-primary" onClick={() => openAuth("login")}>Iniciar sesión</button>
          <button type="button" className="btn btn-ghost" onClick={() => openAuth("registro")}>Crear cuenta</button>
        </Mensaje>
      );
    } else if (error === "permission-denied") {
      contenido = (
        <Mensaje titulo="Sin permiso para leer el ranking"
          texto="Las reglas de Firestore no permiten leer los datos de otros jugadores. Pide a quien administra Firebase que habilite la lectura de la colección de jugadores (ver README)." />
      );
    } else if (error === "unavailable") {
      contenido = (
        <Mensaje titulo="Sin conexión" texto="El ranking necesita internet. Conéctate e inténtalo de nuevo.">
          <button type="button" className="btn btn-primary" onClick={recargar}>Reintentar</button>
        </Mensaje>
      );
    } else if (error === "auth/not-configured") {
      contenido = <Mensaje titulo="Firebase aún no está configurado" texto="Crea el archivo .env con los datos del proyecto (ver README) y reinicia el servidor." />;
    } else {
      contenido = (
        <Mensaje titulo="No se pudo cargar el ranking" texto={`Ocurrió un error (${error}). Inténtalo de nuevo.`}>
          <button type="button" className="btn btn-primary" onClick={recargar}>Reintentar</button>
        </Mensaje>
      );
    }
  } else if (rows.length === 0) {
    contenido = <Mensaje titulo="Aún no hay puntuaciones" texto="Nadie ha registrado puntos todavía. ¡Juega y sé el primero en aparecer aquí!" />;
  } else {
    const miPuesto = user ? rows.findIndex((r) => r.uid === user.uid) : -1;
    contenido = (
      <>
        {miPuesto >= 0 && (
          <p className="mb-4 border-l-4 border-lime bg-panel px-4 py-3 text-mist">
            Tu posición: <strong className="font-pixel text-xs text-lime">#{miPuesto + 1}</strong> de {rows.length}
          </p>
        )}

        <div className="panel overflow-hidden">
          <table className="w-full text-left">
            <caption className="sr-only">Ranking de jugadores por puntuación total</caption>
            <thead>
              <tr className="border-b-2 border-edge text-xs uppercase tracking-widest text-mist/60">
                <th scope="col" className="w-14 px-3 py-3 sm:w-20 sm:px-5">#</th>
                <th scope="col" className="px-2 py-3">Jugador</th>
                <th scope="col" className="hidden px-2 py-3 sm:table-cell">Nivel</th>
                <th scope="col" className="px-3 py-3 text-right sm:px-5">Puntos</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const yo = user && r.uid === user.uid;
                const nombre = yo && user.displayName ? user.displayName : r.nombre;
                return (
                  <tr key={r.uid} className={`border-t border-edge ${yo ? "bg-lime/10" : ""}`}>
                    <td className={`px-3 py-3 font-pixel text-xs sm:px-5 sm:text-sm ${colorPuesto[i] ?? "text-cyan"}`}>{i + 1}</td>
                    <td className="max-w-[9rem] px-2 py-3 sm:max-w-none">
                      <span className="block truncate font-bold text-mist">
                        {nombre}
                        {yo && <span className="ml-2 bg-lime px-1.5 py-0.5 text-[10px] font-bold uppercase text-circuit">Tú</span>}
                      </span>
                    </td>
                    <td className="hidden px-2 py-3 text-sm text-mist/80 sm:table-cell">{nivel(r.unlockedLevelIndex)}</td>
                    <td className="px-3 py-3 text-right font-pixel text-xs text-lime sm:px-5 sm:text-sm">{num(r.totalScore)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-mist/70">
          <p>
            {fromCache ? "Sin conexión: última lista guardada" : "Actualizado"}{at ? ` a las ${hora(at)}` : ""}
          </p>
          <button type="button" onClick={recargar} className="min-h-[44px] px-2 font-bold text-cyan hover:text-lime">
            ↻ Actualizar
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Ranking" desc="Los mejores jugadores de Overclocked, ordenados por su puntuación total." />
      <div className="container-page py-10">{contenido}</div>
    </>
  );
}
