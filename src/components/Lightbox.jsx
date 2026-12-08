import { useEffect, useRef } from "react";
import Icon from "./Icon";

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

function Flecha({ dir }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square"
         className="h-6 w-6" aria-hidden="true">
      <path d={dir === "izq" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

// Visor ampliado: flechas del teclado, deslizar en el móvil, Escape para cerrar.
export default function Lightbox({ items, index, onClose, onChange }) {
  const ref = useRef(null);
  const toque = useRef(null);
  const total = items.length;
  const item = items[index];
  const ir = (d) => onChange((index + d + total) % total);

  // Al abrir: bloquea el scroll y mueve el foco; al cerrar los devuelve
  useEffect(() => {
    const previo = document.activeElement;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => { document.body.style.overflow = ""; previo?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "ArrowLeft" && total > 1) return ir(-1);
      if (e.key === "ArrowRight" && total > 1) return ir(1);
      if (e.key !== "Tab" || !ref.current) return;
      const els = ref.current.querySelectorAll(FOCUSABLE);
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1], activo = document.activeElement;
      if (e.shiftKey && (activo === first || activo === ref.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && activo === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const btn = "grid h-12 w-12 place-items-center bg-circuit/80 text-lime hover:bg-edge";

  return (
    <div ref={ref} role="dialog" aria-modal="true" tabIndex={-1}
      aria-label={`Imagen ${index + 1} de ${total}: ${item.titulo}`}
      className="fixed inset-0 z-[70] flex flex-col bg-black/90 p-3 outline-none sm:p-6"
      onTouchStart={(e) => { toque.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (toque.current == null || total < 2) return;
        const dx = e.changedTouches[0].clientX - toque.current;
        toque.current = null;
        if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1);
      }}>
      <div className="flex items-center justify-between text-mist">
        <p className="text-sm" aria-hidden="true">{index + 1} / {total}</p>
        <button type="button" onClick={onClose} aria-label="Cerrar" className={btn}><Icon name="close" /></button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center py-3">
        {total > 1 && (
          <button type="button" onClick={() => ir(-1)} aria-label="Imagen anterior" className={`${btn} absolute left-0 z-10`}>
            <Flecha dir="izq" />
          </button>
        )}
        <img key={item.id} src={item.src} width={item.w} height={item.h} alt={item.alt}
             style={{ imageRendering: "auto" }} className="max-h-full max-w-full object-contain" />
        {total > 1 && (
          <button type="button" onClick={() => ir(1)} aria-label="Imagen siguiente" className={`${btn} absolute right-0 z-10`}>
            <Flecha dir="der" />
          </button>
        )}
      </div>

      <div className="mx-auto max-w-2xl pb-2 text-center">
        <h2 className="font-pixel text-xs leading-relaxed text-lime sm:text-sm">{item.titulo}</h2>
        <p className="mt-2 text-sm text-mist/85">{item.texto}</p>
      </div>
    </div>
  );
}
