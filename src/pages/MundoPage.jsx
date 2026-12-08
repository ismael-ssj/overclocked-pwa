import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import Icon from "../components/Icon";
import { menu } from "../data/menu";
import { escenarios } from "../data/mundo";

// Todo el mundo: escenarios del juego y acceso a las secciones del submenú "Mundo"
export default function MundoPage() {
  const secciones = menu.find((m) => m.hijos)?.hijos ?? [];
  return (
    <>
      <PageHeader title="Mundo" desc="Recorre los escenarios del juego y explora los obstáculos, los items y las imágenes del mundo de Overclocked." />

      <section className="container-page pt-10" aria-labelledby="escenarios-t">
        <SectionTitle kicker="Paisajes">
          <span id="escenarios-t">Escenarios del mundo</span>
        </SectionTitle>
        <ul className="grid gap-6 md:grid-cols-2">
          {escenarios.map((e) => (
            <li key={e.id}>
              <figure className="panel h-full overflow-hidden">
                {/* image-rendering automático: son ilustraciones grandes, no pixel art a escala 1:1 */}
                <img src={e.src} width={e.w} height={e.h} alt={e.alt} loading="lazy" decoding="async"
                     style={{ imageRendering: "auto" }} className="aspect-video w-full object-cover" />
                <figcaption className="p-5">
                  <h3 className="font-pixel text-xs leading-relaxed text-lime">{e.titulo}</h3>
                  <p className="mt-2 text-sm text-mist/80">{e.texto}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page py-12" aria-labelledby="secciones-t">
        <SectionTitle kicker="Explora">
          <span id="secciones-t">Secciones del mundo</span>
        </SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {secciones.map((s) => (
            <li key={s.path}>
              <Link to={s.path} className="panel group flex h-full items-start gap-4 p-5 transition-colors hover:bg-edge">
                <span className="text-cyan group-hover:text-lime"><Icon name={s.icon} className="h-8 w-8" /></span>
                <span>
                  <span className="block font-bold text-mist">{s.label}</span>
                  <span className="mt-1 block text-sm text-mist/75">{s.desc}</span>
                </span>
              </Link>
            </li>
          ))}
          <li>
            <Link to={{ pathname: "/", hash: "#minijuegos" }} className="panel group flex h-full items-start gap-4 p-5 transition-colors hover:bg-edge">
              <span className="text-cyan group-hover:text-lime"><Icon name="chip" className="h-8 w-8" /></span>
              <span>
                <span className="block font-bold text-mist">Minijuegos por reparar</span>
                <span className="mt-1 block text-sm text-mist/75">Cables, secuencia de luces y reparación de placa.</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
