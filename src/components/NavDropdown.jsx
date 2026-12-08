import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";

const linkBase = "px-3 py-2 text-sm font-bold transition-colors";

function Chevron({ open }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square"
         className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// ¿La página actual pertenece a este grupo?
function useGrupoActivo(item) {
  const { pathname } = useLocation();
  return [item.path, ...item.hijos.map((h) => h.path)].some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

// ───────── Escritorio: se abre al pasar el mouse o al hacer clic ─────────
export function NavDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const tipo = useRef("mouse");
  const { pathname } = useLocation();
  const activo = useGrupoActivo(item);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const fuera = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const tecla = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", tecla);
    return () => { document.removeEventListener("pointerdown", fuera); document.removeEventListener("keydown", tecla); };
  }, [open]);

  const links = [{ path: item.path, label: "Todo el mundo", icon: item.icon }, ...item.hijos];

  return (
    <div ref={ref} className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}>
      <button type="button" aria-expanded={open} aria-haspopup="true"
        onPointerDown={(e) => { tipo.current = e.pointerType; }}
        // Con mouse el hover ya lo abrió: el clic lo mantiene abierto. Con teclado o toque alterna.
        onClick={(e) => setOpen((o) => (tipo.current === "mouse" && e.detail > 0 ? true : !o))}
        className={`${linkBase} flex items-center gap-1 ${activo ? "bg-lime text-circuit" : open ? "text-lime" : "text-mist hover:text-lime"}`}>
        {item.label}
        <Chevron open={open} />
      </button>

      {open && (
        <ul className="absolute left-0 top-full z-50 w-56 border-2 border-edge bg-circuit p-1 shadow-[4px_4px_0_#1F4A40]">
          {links.map((l) => (
            <li key={l.path}>
              <NavLink to={l.path} end
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center gap-3 px-3 text-sm font-bold ${isActive ? "bg-lime text-circuit" : "text-mist hover:bg-panel hover:text-lime"}`}>
                <Icon name={l.icon} className="h-5 w-5" />
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ───────── Móvil: acordeón dentro del menú lateral ─────────
export function MobileGroup({ item }) {
  const activo = useGrupoActivo(item);
  const [open, setOpen] = useState(activo);
  const links = [{ path: item.path, label: "Todo el mundo", icon: item.icon }, ...item.hijos];
  const id = `grupo-${item.path.slice(1)}`;

  return (
    <li>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}
        className={`flex min-h-[48px] w-full items-center justify-between gap-3 px-3 font-bold ${activo ? "text-lime" : "text-mist hover:bg-panel"}`}>
        <span className="flex items-center gap-3">
          <Icon name={item.icon} className="h-5 w-5" />
          {item.label}
        </span>
        <Chevron open={open} />
      </button>
      {open && (
        <ul id={id} className="ml-5 border-l-2 border-edge pl-2">
          {links.map((l) => (
            <li key={l.path}>
              <NavLink to={l.path} end
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center gap-3 px-3 text-sm font-bold ${isActive ? "bg-lime text-circuit" : "text-mist hover:bg-panel"}`}>
                <Icon name={l.icon} className="h-4 w-4" />
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
