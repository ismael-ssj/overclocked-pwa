import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { NavDropdown, MobileGroup } from "./NavDropdown";
import { menu } from "../data/menu";
import { useAuth } from "../context/AuthContext";

const linkBase = "px-3 py-2 text-sm font-bold transition-colors";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, loading, openAuth, logout } = useAuth();
  const nombre = user?.displayName || user?.email?.split("@")[0];

  // Cierra el menú al cambiar de página
  useEffect(() => setOpen(false), [pathname]);

  // Bloquea scroll del fondo y cierra con Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Abre el panel de acceso (cerrando antes el menú móvil)
  const abrir = (tab) => { setOpen(false); openAuth(tab); };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-edge bg-circuit/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="font-pixel text-sm text-lime sm:text-base" aria-label="Overclocked, ir al inicio">
          OVERCLOCKED
        </Link>

        {/* Escritorio / tablet horizontal */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {menu.map((m) =>
            m.hijos ? (
              <NavDropdown key={m.path} item={m} />
            ) : (
              <NavLink key={m.path} to={m.path} end={m.path === "/"}
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? "bg-lime text-circuit" : "text-mist hover:text-lime"}`}>
                {m.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          {!loading && (user ? (
            <>
              <Link to="/perfil" aria-label="Mi perfil"
                className="grid h-11 w-11 place-items-center text-lime sm:hidden"><Icon name="user" /></Link>
              <Link to="/perfil" className="hidden max-w-[9rem] truncate text-sm font-bold text-lime hover:underline sm:block">
                {nombre}
              </Link>
              <button type="button" onClick={logout} className="btn btn-ghost hidden !min-h-[40px] text-sm sm:inline-flex">
                Salir
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => openAuth("login")} aria-label="Iniciar sesión"
                className="grid h-11 w-11 place-items-center text-lime sm:hidden"><Icon name="user" /></button>
              <button type="button" onClick={() => openAuth("login")}
                className="btn btn-primary hidden !min-h-[40px] text-sm sm:inline-flex">
                Iniciar sesión
              </button>
            </>
          ))}

          <button type="button" onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center text-lime lg:hidden"
            aria-label="Abrir menú" aria-expanded={open} aria-controls="menu-movil">
            <Icon name="menu" />
          </button>
        </div>
      </div>

      {/* Drawer móvil */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <button className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} aria-label="Cerrar menú" />
          <nav id="menu-movil"
            className="absolute right-0 top-0 flex h-full w-[82%] max-w-xs flex-col bg-circuit p-4 pt-[calc(1rem+env(safe-area-inset-top))] shadow-[-4px_0_0_#1F4A40]">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-pixel text-xs text-lime">MENÚ</span>
              <button type="button" onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center text-lime" aria-label="Cerrar menú">
                <Icon name="close" />
              </button>
            </div>
            <ul className="flex-1 space-y-1 overflow-y-auto">
              {menu.map((m) =>
                m.hijos ? (
                  <MobileGroup key={m.path} item={m} />
                ) : (
                  <li key={m.path}>
                    <NavLink to={m.path} end={m.path === "/"}
                      className={({ isActive }) =>
                        `flex min-h-[48px] items-center gap-3 px-3 font-bold ${isActive ? "bg-lime text-circuit" : "text-mist hover:bg-panel"}`}>
                      <Icon name={m.icon} className="h-5 w-5" />
                      {m.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            {!loading && (user ? (
              <div className="mt-4 space-y-2">
                <Link to="/perfil" className="btn btn-primary w-full">Mi perfil</Link>
                <button type="button" onClick={() => { setOpen(false); logout(); }} className="btn btn-ghost w-full">
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                <button type="button" onClick={() => abrir("login")} className="btn btn-primary w-full">Iniciar sesión</button>
                <button type="button" onClick={() => abrir("registro")} className="btn btn-ghost w-full">Crear cuenta</button>
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
