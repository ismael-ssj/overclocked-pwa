import { useEffect } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

// Registra el service worker y avisa de dos cosas:
//  1) "Listo sin conexión": la primera vez que todo quedó guardado.
//  2) "Nueva versión": cuando hay una actualización disponible.
export default function UpdateToast() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      // Busca actualizaciones cada hora mientras la app esté abierta
      if (registration) setInterval(() => registration.update(), 60 * 60 * 1000);
    },
  });

  // El aviso de "listo sin conexión" se cierra solo
  useEffect(() => {
    if (!offlineReady) return;
    const t = setTimeout(() => setOfflineReady(false), 6000);
    return () => clearTimeout(t);
  }, [offlineReady, setOfflineReady]);

  if (!offlineReady && !needRefresh) return null;

  const close = () => { setOfflineReady(false); setNeedRefresh(false); };

  return (
    <div role="status" aria-live="polite"
      className="fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-[45] lg:inset-x-auto lg:bottom-6 lg:right-6 lg:w-96">
      <div className="panel panel-lime p-4 shadow-lg">
        <p className="font-bold text-mist">
          {needRefresh ? "Hay una nueva versión de Overclocked" : "Overclocked ya funciona sin conexión"}
        </p>
        <p className="mt-1 text-sm text-mist/75">
          {needRefresh
            ? "Actualiza para ver las últimas novedades."
            : "El contenido del juego quedó guardado en tu dispositivo."}
        </p>
        <div className="mt-3 flex gap-2">
          {needRefresh && (
            <button type="button" className="btn btn-primary !min-h-[40px] text-sm"
              onClick={() => updateServiceWorker(true)}>Actualizar</button>
          )}
          <button type="button" className="btn btn-ghost !min-h-[40px] text-sm" onClick={close}>
            {needRefresh ? "Después" : "Entendido"}
          </button>
        </div>
      </div>
    </div>
  );
}
