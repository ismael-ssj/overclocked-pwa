import { useEffect, useState } from "react";

// Franja visible solo cuando no hay internet (login y ranking la necesitan)
export default function OfflineBanner() {
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  if (online) return null;
  return (
    <div role="status" className="bg-amber px-4 py-2 text-center text-sm font-bold text-circuit">
      Sin conexión: puedes seguir explorando, pero el inicio de sesión y el ranking no estarán disponibles.
    </div>
  );
}
