import PageHeader from "../components/PageHeader";
import SpriteViewer from "../components/SpriteViewer";
import { personajes } from "../data/personajes";

const colorRol = {
  protagonista: "bg-lime text-circuit",
  enemigo: "bg-amber text-circuit",
  jefe: "bg-red-400 text-circuit",
};

export default function PersonajesPage() {
  return (
    <>
      <PageHeader title="Personajes"
        desc="Conoce al protagonista y a los enemigos que encontrarás en Overclocked. Elige una animación para verlos en acción." />
      <div className="container-page space-y-10 py-10">
        {personajes.map((p) => (
          <article key={p.id} aria-labelledby={`${p.id}-titulo`} className="panel grid overflow-hidden lg:grid-cols-2">
            <SpriteViewer personaje={p} />
            <div className="p-6 sm:p-8">
              <span className={`inline-block px-2 py-1 text-[11px] font-bold uppercase ${colorRol[p.rol]}`}>
                {p.rolEtiqueta}
              </span>
              <h2 id={`${p.id}-titulo`} className="mt-4 font-pixel text-lg leading-relaxed text-lime sm:text-2xl">
                {p.nombre}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{p.descripcion}</p>

              <h3 className="mb-3 mt-8 font-pixel text-xs text-amber">HABILIDADES</h3>
              <ul className="space-y-2">
                {p.habilidades.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-mist/90">
                    <span className="mt-1.5 h-2 w-2 shrink-0 bg-lime" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
