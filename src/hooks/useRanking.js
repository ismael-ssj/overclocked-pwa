import { useCallback, useEffect, useState } from "react";
import { getRanking } from "../firebase";
import { useAuth } from "../context/AuthContext";

// Guarda la última lista para poder mostrarla sin conexión
const CLAVE = "oc-ranking-v1";
const leerCache = () => { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch { return null; } };
const guardarCache = (rows) => { try { localStorage.setItem(CLAVE, JSON.stringify({ rows, at: Date.now() })); } catch { /* sin espacio o bloqueado */ } };

// status: "loading" | "ok" | "error"
// error: código de Firestore ("permission-denied", "unavailable", ...)
export function useRanking(max = 50) {
  const { user, loading: authLoading } = useAuth();
  const [estado, setEstado] = useState({ status: "loading", rows: [], error: "", at: null, fromCache: false });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (authLoading) return;            // espera a saber si hay sesión (las reglas pueden exigirla)
    let vivo = true;
    setEstado((s) => ({ ...s, status: "loading" }));

    const usarCache = () => {
      const c = leerCache();
      if (!c?.rows?.length) return false;
      setEstado({ status: "ok", rows: c.rows.slice(0, max), error: "", at: c.at, fromCache: true });
      return true;
    };

    if (!navigator.onLine && usarCache()) return;

    getRanking(max)
      .then((rows) => {
        if (!vivo) return;
        guardarCache(rows);
        setEstado({ status: "ok", rows, error: "", at: Date.now(), fromCache: false });
      })
      .catch((err) => {
        if (!vivo) return;
        const sinRed = err?.code === "unavailable" || !navigator.onLine;
        if (sinRed && usarCache()) return;
        setEstado({ status: "error", rows: [], error: err?.code || "desconocido", at: null, fromCache: false });
      });

    return () => { vivo = false; };
  }, [authLoading, user?.uid, max, version]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  return { ...estado, user, recargar };
}
