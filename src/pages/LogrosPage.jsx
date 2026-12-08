import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import { useAuth } from "../context/AuthContext";
import { getUserScores } from "../firebase";
import { logros } from "../data/logros";

function mensajeError(err) {
  if (err?.code === "permission-denied") return "No hay permiso para leer tu progreso (revisa las reglas de Firestore).";
  if (err?.code === "unavailable") return "No se pudo cargar tu progreso. Revisa tu conexión.";
  console.error(err);
  return "No se pudo cargar tu progreso.";
}

function Candado() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"
         className="h-8 w-8" aria-hidden="true">
      <path d="M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export default function LogrosPage() {
  const { user, loading: authLoading, openAuth } = useAuth();
  const [estado, setEstado] = useState({ status: "idle", datos: null, error: "" });

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setEstado({ status: "idle", datos: null, error: "" }); return; }
    let vivo = true;
    setEstado({ status: "loading", datos: null, error: "" });
    getUserScores(user.uid)
      .then((datos) => vivo && setEstado({ status: "ok", datos, error: "" }))
      .catch((e) => vivo && setEstado({ status: "error", datos: null, error: mensajeError(e) }));
    return () => { vivo = false; };
  }, [authLoading, user?.uid]);

  const { datos, status } = estado;
  const lista = logros.map((l) => ({
    ...l,
    ok: datos ? l.desbloqueado(datos) : false,
    nota: datos ? l.pista?.(datos) ?? null : null,
  }));
  const total = lista.length;
  const obtenidos = lista.filter((l) => l.ok).length;

  return (
    <>
      <PageHeader title="Logros" desc="Completa desafíos y supera niveles para desbloquear logros. Tu progreso se guarda en tu cuenta." />
      <div className="container-page py-10">
        {!authLoading && !user && (
          <div className="panel mb-8 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-mist">Inicia sesión para ver cuáles de estos logros ya desbloqueaste.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="button" className="btn btn-primary" onClick={() => openAuth("login")}>Iniciar sesión</button>
              <button type="button" className="btn btn-ghost" onClick={() => openAuth("registro")}>Crear cuenta</button>
            </div>
          </div>
        )}

        {user && status === "loading" && <p className="mb-8 text-mist/70" aria-busy="true">Cargando tus logros…</p>}
        {user && status === "error" && (
          <p role="alert" className="mb-8 border-l-4 border-red-400 bg-red-950/50 px-3 py-2 text-sm text-red-200">{estado.error}</p>
        )}

        {user && status === "ok" && (
          <div className="mb-8">
            <p className="text-mist">
              <strong className="font-pixel text-sm text-lime">{obtenidos}</strong> de {total} logros desbloqueados
            </p>
            <div className="mt-3 h-3 bg-edge" role="progressbar" aria-valuemin={0} aria-valuemax={total}
                 aria-valuenow={obtenidos} aria-label="Logros desbloqueados">
              <div className="h-full bg-lime" style={{ width: `${(obtenidos / total) * 100}%` }} />
            </div>
          </div>
        )}

        <ul className="grid gap-4 sm:grid-cols-2">
          {lista.map((l) => (
            <li key={l.id}>
              <article className={`panel flex h-full gap-4 p-5 ${l.ok ? "panel-lime" : ""}`}>
                <span className={`grid h-16 w-16 shrink-0 place-items-center ${l.ok ? "bg-amber text-circuit" : "bg-circuit text-mist/40"}`}>
                  {l.ok ? <Icon name={l.icono} className="h-8 w-8" /> : <Candado />}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-cyan">{l.categoria}</span>
                    <span className={`px-2 py-0.5 text-[11px] font-bold uppercase ${l.ok ? "bg-lime text-circuit" : "bg-edge text-mist/80"}`}>
                      {l.ok ? "Desbloqueado" : "Bloqueado"}
                    </span>
                  </div>
                  <h2 className={`mt-2 font-pixel text-xs leading-relaxed sm:text-sm ${l.ok ? "text-lime" : "text-mist/80"}`}>{l.titulo}</h2>
                  <p className="mt-2 text-sm text-mist/80">{l.descripcion}</p>
                  {!l.ok && l.nota && <p className="mt-2 text-xs text-amber">{l.nota}</p>}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
