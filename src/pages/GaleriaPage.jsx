import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Lightbox from "../components/Lightbox";
import { imagenes, categorias } from "../data/galeria";

export default function GaleriaPage() {
  const [cat, setCat] = useState("todo");
  const [abierta, setAbierta] = useState(null); // posición dentro de las imágenes visibles
  const visibles = cat === "todo" ? imagenes : imagenes.filter((i) => i.categoria === cat);
  const cuenta = (id) => (id === "todo" ? imagenes.length : imagenes.filter((i) => i.categoria === id).length);

  return (
    <>
      <PageHeader title="Galería" desc="Escenarios, personajes y capturas de Overclocked. Toca una imagen para verla en grande." />
      <div className="container-page py-10">
        <div role="group" aria-label="Filtrar por categoría" className="mb-6 flex flex-wrap gap-2">
          {categorias.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}
              className={`min-h-[44px] px-4 text-sm font-bold transition-colors ${cat === c.id ? "bg-lime text-circuit" : "bg-panel text-mist hover:bg-edge"}`}>
              {c.label} <span className="opacity-70">({cuenta(c.id)})</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{visibles.length} imágenes</p>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((img, i) => (
            <li key={img.id}>
              <button type="button" onClick={() => setAbierta(i)} aria-label={`Ampliar: ${img.titulo}`}
                className="panel group block h-full w-full overflow-hidden text-left transition-colors hover:bg-edge">
                <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async"
                     style={{ imageRendering: "auto" }} className="aspect-video w-full object-cover" />
                <span className="block p-4">
                  <span className="block font-bold text-mist">{img.titulo}</span>
                  <span className="mt-1 block text-sm text-mist/75">{img.texto}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {abierta !== null && (
        <Lightbox items={visibles} index={abierta} onClose={() => setAbierta(null)} onChange={setAbierta} />
      )}
    </>
  );
}
