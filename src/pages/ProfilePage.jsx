import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { getUserScores, LEVEL_ORDER, LEVEL_NAMES } from "../firebase";

const nombreNivel = (id) => LEVEL_NAMES[id] ?? id;
const num = (n) => Number(n ?? 0).toLocaleString("es-MX");
const tiempo = (s) => {
  const t = Math.round(Number(s) || 0);
  return t > 0 ? `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}` : "—";
};

function mensajeError(err) {
  if (err?.code === "permission-denied") return "No hay permiso para leer tu progreso (revisa las reglas de Firestore).";
  if (err?.code === "unavailable" || err?.code === "auth/not-configured") return "No se pudo cargar tu progreso. Revisa tu conexión.";
  console.error(err);
  return "No se pudo cargar tu progreso.";
}

function Estado({ nivel }) {
  if (!nivel) return <span className="bg-edge px-2 py-1 text-[11px] font-bold uppercase text-mist/80">Sin jugar</span>;
  return nivel.completed
    ? <span className="bg-lime px-2 py-1 text-[11px] font-bold uppercase text-circuit">Completado</span>
    : <span className="bg-amber px-2 py-1 text-[11px] font-bold uppercase text-circuit">En progreso</span>;
}

function Progreso({ uid }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let vivo = true;
    setData(null); setError("");
    getUserScores(uid)
      .then((d) => vivo && setData(d))
      .catch((e) => vivo && setError(mensajeError(e)));
    return () => { vivo = false; };
  }, [uid]);

  if (error) return <p role="alert" className="border-l-4 border-red-400 bg-red-950/50 px-3 py-2 text-sm text-red-200">{error}</p>;
  if (!data) return <p className="text-mist/70">Cargando progreso…</p>;

  const porId = Object.fromEntries(data.levels.map((l) => [l.levelId, l]));
  const ids = [...LEVEL_ORDER, ...data.levels.map((l) => l.levelId).filter((id) => !LEVEL_ORDER.includes(id))];
  const completados = data.levels.filter((l) => l.completed).length;
  const desbloqueado = LEVEL_ORDER[data.unlockedLevelIndex] ?? `Nivel ${data.unlockedLevelIndex}`;

  const stats = [
    { etiqueta: "Puntuación total", valor: num(data.totalScore) },
    { etiqueta: "Nivel desbloqueado", valor: nombreNivel(desbloqueado) },
    { etiqueta: "Niveles completados", valor: `${completados}/${LEVEL_ORDER.length}` },
  ];

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <li key={s.etiqueta} className="panel p-5">
            <p className="text-xs text-mist/70">{s.etiqueta}</p>
            <p className="mt-2 font-pixel text-sm leading-relaxed text-amber sm:text-base">{s.valor}</p>
          </li>
        ))}
      </ul>

      <h3 className="mb-4 mt-8 font-pixel text-xs text-lime">POR NIVEL</h3>
      <ul className="grid gap-4 md:grid-cols-2">
        {ids.map((id) => {
          const n = porId[id];
          return (
            <li key={id} className="panel p-5">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-bold text-mist">{nombreNivel(id)}</h4>
                <Estado nivel={n} />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div><dt className="text-xs text-mist/60">Mejor puntuación</dt><dd className="font-bold text-lime">{n ? num(n.bestScore) : "—"}</dd></div>
                <div><dt className="text-xs text-mist/60">Mejor tiempo</dt><dd className="font-bold text-lime">{n ? tiempo(n.bestTimeSeconds) : "—"}</dd></div>
                <div><dt className="text-xs text-mist/60">Monedas</dt><dd className="font-bold text-lime">{n ? num(n.coinsCollected) : "—"}</dd></div>
                <div><dt className="text-xs text-mist/60">Enemigos</dt><dd className="font-bold text-lime">{n ? num(n.enemiesDefeated) : "—"}</dd></div>
              </dl>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function ProfilePage() {
  const { user, loading, openAuth, logout } = useAuth();

  if (loading) {
    return (<><PageHeader title="Mi perfil" /><div className="container-page py-10 text-mist/70">Cargando…</div></>);
  }

  if (!user) {
    return (
      <>
        <PageHeader title="Mi perfil" desc="Inicia sesión para ver tu progreso, tus logros y tu posición en el ranking." />
        <div className="container-page py-10">
          <div className="panel flex flex-col gap-3 p-6 sm:flex-row">
            <button type="button" className="btn btn-primary" onClick={() => openAuth("login")}>Iniciar sesión</button>
            <button type="button" className="btn btn-ghost" onClick={() => openAuth("registro")}>Crear cuenta</button>
          </div>
        </div>
      </>
    );
  }

  const nombre = user.displayName || user.email?.split("@")[0];
  const desde = user.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <>
      <PageHeader title="Mi perfil" />
      <div className="container-page grid gap-6 py-10 lg:grid-cols-3">
        <section className="panel panel-lime h-fit p-6" aria-label="Datos de la cuenta">
          <span className="grid h-20 w-20 place-items-center bg-mist">
            <img src="/img/robot-idle.png" alt="" width="32" height="34" className="h-16 w-auto" />
          </span>
          <h2 className="mt-4 break-words font-pixel text-sm leading-relaxed text-lime">{nombre}</h2>
          <p className="mt-2 break-all text-sm text-mist/80">{user.email}</p>
          {desde && <p className="mt-1 text-xs text-mist/60">Jugador desde el {desde}</p>}
          <button type="button" onClick={logout} className="btn btn-ghost mt-6 w-full">Cerrar sesión</button>
        </section>

        <section className="lg:col-span-2" aria-label="Progreso">
          <Progreso uid={user.uid} />
        </section>
      </div>
    </>
  );
}
