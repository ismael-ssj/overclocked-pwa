import { Link } from "react-router-dom";
import { useRanking } from "../hooks/useRanking";
import { juego } from "../data/juego";

const num = (n) => Number(n ?? 0).toLocaleString("es-MX");

// Top 3 real. Si no se puede leer (sin sesión, sin conexión...), muestra datos de ejemplo.
export default function RankingPreview() {
  const { status, rows } = useRanking(3);
  const real = status === "ok" && rows.length > 0;
  const lista = real
    ? rows.map((r) => ({ id: r.uid, nombre: r.nombre, puntos: r.totalScore }))
    : juego.rankingVista.map((r) => ({ id: r.nombre, nombre: r.nombre, puntos: r.puntos }));

  return (
    <div className="panel p-5">
      <p className="mb-4 flex items-center justify-between text-xs uppercase tracking-widest text-mist/60">
        <span>Top jugadores</span>
        {!real && status !== "loading" && <span>Vista previa</span>}
      </p>
      {status === "loading" ? (
        <div className="space-y-2" aria-busy="true">
          {[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse bg-edge/60" />)}
        </div>
      ) : (
        <ol className="space-y-2">
          {lista.map((r, i) => (
            <li key={r.id} className="flex items-center gap-4 bg-circuit/60 px-4 py-3">
              <span className={`font-pixel text-xs ${i === 0 ? "text-amber" : "text-cyan"}`}>#{i + 1}</span>
              <span className="min-w-0 flex-1 truncate font-bold text-mist">{r.nombre}</span>
              <span className="font-pixel text-xs text-lime">{num(r.puntos)}</span>
            </li>
          ))}
        </ol>
      )}
      {real && <Link to="/ranking" className="mt-4 inline-block py-2 text-sm font-bold text-cyan hover:text-lime">Ver ranking completo →</Link>}
    </div>
  );
}
