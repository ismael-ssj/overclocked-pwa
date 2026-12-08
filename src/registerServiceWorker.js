export function registerServiceWorker(options = {}) {
  if (!("serviceWorker" in navigator)) return;

  const { onUpdate, onSuccess } = options;

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      });

      if (registration.waiting && typeof onUpdate === "function") {
        onUpdate(registration);
      }

      registration.addEventListener("updatefound", () => {
        const installingWorker = registration.installing;
        if (!installingWorker) return;

        installingWorker.addEventListener("statechange", () => {
          if (installingWorker.state === "installed") {
            if (navigator.serviceWorker.controller) {
              if (typeof onUpdate === "function") {
                onUpdate(registration);
              }
            } else if (typeof onSuccess === "function") {
              onSuccess(registration);
            }
          }
        });
      });
    } catch (error) {
      console.error("Error al registrar el Service Worker:", error);
    }
  });
}
