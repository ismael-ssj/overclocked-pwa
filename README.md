# Overclocked PWA

## Arranque
```bash
npm install
npm run dev
```
Abre http://localhost:5173 y prueba con DevTools > modo dispositivo (F12, Ctrl+Shift+M).

> El service worker NO corre en `npm run dev`. Para probarlo:
> ```bash
> npm run build && npm run preview   # abre http://localhost:4173
> ```

## PWA-01: qué incluye
- Vite + React + Tailwind (mobile-first)
- Layout: Navbar (escritorio) + menú lateral y barra inferior (móvil) + Footer
- Todas las rutas del diagrama como páginas temporales
- Home con hero, novedades y accesos
- Accesibilidad: enlace "Saltar al contenido", foco visible, reduce-motion, áreas táctiles de 44px+

## Breakpoints
- base: móvil (< 640px)
- sm: 640px · lg: 1024px (aparece el menú horizontal y desaparece la barra inferior)

## Para editar el menú
Todo sale de `src/data/navigation.js`.

## PWA-03: Landing page
- `src/pages/Home.jsx`: hero, sinopsis, minijuegos, accesos, ranking (vista previa), novedades, descarga
- Textos editables en `src/data/juego.js` (hay TODOs para los datos reales)
- Imagen del hero: `public/img/escenario.jpg`

## PWA-04: Service worker
- `vite.config.js`: vite-plugin-pwa (Workbox) con precaché de todos los archivos del build
- Fuentes autoalojadas con @fontsource (funcionan sin conexión)
- `src/components/UpdateToast.jsx`: avisa "listo sin conexión" y "nueva versión disponible"
- `src/components/OfflineBanner.jsx`: aviso cuando no hay internet
- `vercel.json` y `public/_redirects`: rutas profundas en Vercel/Netlify

## Login y registro (Firebase Authentication)
Botón **Iniciar sesión** (barra superior / menú móvil) abre un panel con dos pestañas: *Iniciar sesión* y *Crear cuenta*.
También hay página completa en `/login` y perfil en `/perfil`.

### Configurar Firebase (una sola vez)
1. https://console.firebase.google.com > **Agregar proyecto**.
2. **Authentication > Comenzar > Sign-in method**: activa **Correo electrónico/Contraseña** y **Google**.
3. **Configuración del proyecto > Tus apps > Web (</>)**: registra la app y copia el `firebaseConfig`.
4. En la raíz del proyecto: `cp .env.example .env` y pega los valores.
5. **Authentication > Settings > Authorized domains**: agrega el dominio donde publiques (p. ej. `tu-app.vercel.app`). `localhost` ya viene autorizado.
6. Reinicia `npm run dev` (Vite solo lee `.env` al arrancar).

> Sin `.env` la web funciona normal y el formulario muestra un aviso.
> No subas `.env` a GitHub: agrégalo a `.gitignore`.

### Archivos
- `src/firebase.js`: inicialización
- `src/context/AuthContext.jsx`: usuario, login, registro, Google, recuperar contraseña, cerrar sesión
- `src/components/AuthForm.jsx` y `AuthModal.jsx`: formulario con pestañas y panel emergente
- `src/utils/authErrors.js`: mensajes de error en español
- `src/pages/LoginPage.jsx` y `ProfilePage.jsx`

## Personajes
Página `/personajes` con el protagonista, el dron (enemigo básico) y el Golem de Acero (jefe), cada uno con botones para ver sus animaciones.
- `src/data/personajes.js`: nombres, descripciones, habilidades y animaciones (editable)
- `src/components/SpriteViewer.jsx`: escenario animado con pausa
- `src/styles/personajes.css`: animación por cuadros (steps) y escenario
- `public/img/personajes/`: una tira PNG por animación (cuadros de igual tamaño)

Para agregar otro personaje o animación: sube la tira a `public/img/personajes/` y añade una entrada en `personajes.js`
(`frames` = cuadros, `cw`/`ch` = tamaño de un cuadro, `fps` = velocidad).

## Menú principal
- Escritorio: **Mundo** es un desplegable (se abre con el mouse o con clic) con *Todo el mundo, Obstáculos, Items* y *Galería*.
- Móvil: en el menú lateral, *Mundo* es un acordeón con las mismas opciones.
- `src/data/menu.js` define qué secciones se agrupan (los nombres salen de `navigation.js`).
- `src/components/NavDropdown.jsx`: desplegable de escritorio y grupo móvil.

## Minijuegos e items
- `src/data/minijuegos.js`: Cables, Secuencia de luces y Reparación de placa, cada uno con su item.
- Se muestran en el Inicio (sección "Minijuegos por reparar") y en `/items`.
- `/mundo` reúne las secciones del submenú.

## Ranking
Página `/ranking`: tabla con los jugadores que ya tienen puntos (`totalScore > 0`), de mayor a menor. Muestra posición, nombre, nivel desbloqueado y puntos; resalta al jugador con sesión iniciada ("Tú"). El Inicio muestra el Top 3 real.
- `src/firebase.js` → `getRanking()` y `RANKING_COLLECTION` (colección que se lee, por defecto `users`)
- `src/hooks/useRanking.js`: carga, errores y copia guardada para ver sin conexión
- `src/pages/RankingPage.jsx` y `src/components/RankingPreview.jsx`

**Nombre del jugador:** se toma del primer campo que exista en `users/{uid}`: `displayName`, `username`, `userName`, `nombre`, `name`, `nickname`, `playerName`. Si no hay ninguno, se muestra el inicio del correo ocultado (`ism•••`). Nunca se muestra el correo completo.

**Reglas de Firestore (importante):** para leer a *otros* jugadores, las reglas deben permitir listar `users`. Ejemplo mínimo (solo jugadores con sesión):
```
match /users/{uid} {
  allow read: if request.auth != null;
  allow write: if request.auth != null && request.auth.uid == uid;
}
```
Con esto cualquier jugador con sesión podría leer también los correos guardados en `users`. Más seguro: que el juego escriba además `leaderboard/{uid}` con solo `displayName` y `totalScore`, y cambiar `RANKING_COLLECTION` a `"leaderboard"`.

## Imágenes del mundo
- Inicio (derecha del hero): `public/img/ciudadela.jpg`. Para cambiarla, edita el `src` en `src/pages/Home.jsx`.
- Página `/mundo`: galería "Escenarios del mundo" con `ciudadela.jpg` y `ciudad-circuitos.jpg`. Títulos y textos en `src/data/mundo.js`; para agregar otra, suma una entrada.
- `public/img/escenario.jpg` (captura anterior del hero) ya no se usa en el Inicio; se puede aprovechar en la Galería.

## Logros
Página `/logros`: 4 logros que se calculan con el progreso real del jugador (`users/{uid}/levels/*`):
- **Primeros pasos**, **Camino despejado** y **Sistema restaurado**: se desbloquean cuando `completed = true` en `tutorial`, `level_1` y `level_2`.
- **Intocable** (pasar el juego sin recibir daño): requiere que el juego guarde el daño por nivel. Se acepta en cada documento de nivel cualquiera de: `damageTaken` o `hitsTaken` (número, 0 = sin daño) o `noDamage` / `flawless` (booleano). Sin ese campo, este logro queda bloqueado.
- Textos y condiciones en `src/data/logros.js`.

## Galería
Página `/galeria` con filtros (Todo / Escenarios / Personajes) y visor ampliado (flechas del teclado, deslizar en móvil, Escape).
- `src/data/galeria.js`: lista de imágenes (para agregar una, súbela a `public/img/` y añade una entrada).
- `src/components/Lightbox.jsx`: visor.
- `public/img/galeria/`: imágenes de personajes hechas con los sprites del juego.

## Créditos
Página `/creditos`: foto del equipo (`public/img/equipo.jpg`) y una tarjeta por integrante con su área (Página web PWA, Videojuego, App móvil).
- Nombres y descripciones en `src/data/creditos.js`.
