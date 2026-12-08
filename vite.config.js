import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Incluye automáticamente todos los archivos estáticos de la carpeta public/
      includeAssets: ['**/*.{png,jpg,jpeg,svg,webp,ico}'],
      workbox: {
        // Asegura que Workbox precachee todas las imágenes generadas o en public/
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg,webp}'],
        // Opcional: caché en tiempo de ejecución por si alguna imagen se carga dinámicamente
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30, // 30 días
              },
            },
          },
        ],
      },
    }),
  ],
});
