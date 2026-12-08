import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { equipo, equipoFoto } from "../data/creditos";

const areas = {
  pwa:   { etiqueta: "Página web PWA", chip: "bg-cyan text-circuit",  inicial: "bg-cyan text-circuit" },
  juego: { etiqueta: "Videojuego",     chip: "bg-lime text-circuit",  inicial: "bg-lime text-circuit" },
  movil: { etiqueta: "App móvil",      chip: "bg-amber text-circuit", inicial: "bg-amber text-circuit" },
};

export default function CreditosPage() {
  return (
    <>
      <PageHeader title="Créditos" desc="Las personas que hicieron posible Overclocked: el videojuego, la app móvil y esta página web." />

      <section className="container-page pt-10" aria-label="Foto del equipo">
        <figure className="panel panel-lime overflow-hidden">
          {/* image-rendering automático: es una ilustración grande, no pixel art a escala 1:1 */}
          <img src={equipoFoto.src} width={equipoFoto.w} height={equipoFoto.h} alt={equipoFoto.alt}
               style={{ imageRendering: "auto" }} className="aspect-video w-full object-cover" />
        </figure>
      </section>

      <section className="container-page py-12" aria-labelledby="equipo-t">
        <SectionTitle kicker="Desarrollado por">
          <span id="equipo-t">Equipo Overclocked</span>
        </SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {equipo.map((p) => {
            const a = areas[p.area];
            return (
              <li key={p.nombre}>
                <article className="panel flex h-full flex-col p-5">
                  <span className={`grid h-14 w-14 place-items-center font-pixel text-sm ${a.inicial}`} aria-hidden="true">
                    {p.iniciales}
                  </span>
                  <h3 className="mt-4 font-bold leading-snug text-mist">{p.nombre}</h3>
                  <span className={`mt-2 inline-block self-start px-2 py-1 text-[11px] font-bold uppercase ${a.chip}`}>
                    {a.etiqueta}
                  </span>
                  <p className="mt-3 text-sm text-mist/80">{p.descripcion}</p>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-center text-sm text-mist/70">¡Gracias por jugar!</p>
      </section>
    </>
  );
}
