import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // "prompt": cuando hay versión nueva, avisamos al usuario (ver UpdateToast.jsx)
      registerType: "prompt",
      injectRegister: false,          // el registro se hace desde React (useRegisterSW)
      manifest: false,                // usamos nuestro public/manifest.json
      includeManifestIcons: false,
      workbox: {
        // Todo lo que genera el build + lo de /public se guarda para uso sin conexión
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,woff2,json}"],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        // Navegación SPA sin conexión: cualquier ruta devuelve index.html
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/__\//, /^\/api\//],
        // Las peticiones a Firebase (login/ranking) NO se interceptan: van directo a la red.
      },
      devOptions: { enabled: false },
    }),
  ],
});
