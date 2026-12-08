import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { minijuegos } from "../data/minijuegos";

// Íconos simples dibujados en SVG (sin dependencias)
function ItemIcon({ tipo }) {
  const p = {
    cobre: (<><path d="M3 18h4l3-9 4 9 3-9h4" /><circle cx="3" cy="18" r="1.2" /><circle cx="21" cy="9" r="1.2" /></>),
    condensador: (<><path d="M2 12h7M15 12h7M9 5v14M15 5v14M4 5h4M6 3v4" /></>),
    chip: (<><path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>),
  }[tipo];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"
         className="h-10 w-10" aria-hidden="true">{p}</svg>
  );
}

const color = { cobre: "text-amber", condensador: "text-cyan", chip: "text-lime" };

export default function ItemsPage() {
  return (
    <>
      <PageHeader title="Items" desc="Cada minijuego tiene un item asociado que mejora al protagonista." />
      <div className="container-page py-10">
        <ul className="grid gap-4 md:grid-cols-3">
          {minijuegos.map((m, i) => (
            <li key={m.item.id}>
              <article className="panel flex h-full flex-col p-6">
                <span className={`grid h-16 w-16 place-items-center bg-circuit ${color[m.item.icono]}`}>
                  <ItemIcon tipo={m.item.icono} />
                </span>
                <p className="mt-5 text-xs uppercase tracking-widest text-mist/60">Item {i + 1}</p>
                <h2 className="mt-1 font-pixel text-sm leading-relaxed text-lime">{m.item.nombre}</h2>
                <p className="mt-3 text-lg font-bold text-amber">{m.item.efecto}</p>
                <p className="mt-auto pt-6 text-sm text-mist/75">
                  Item del minijuego <strong className="text-mist">{m.nombre}</strong>
                </p>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link to={{ pathname: "/", hash: "#minijuegos" }} className="font-bold text-cyan hover:text-lime">
            Ver los minijuegos →
          </Link>
        </p>
      </div>
    </>
  );
}
