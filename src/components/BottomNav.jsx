import { NavLink } from "react-router-dom";
import Icon from "./Icon";
import { sections, bottomNav } from "../data/navigation";

const items = [
  ...bottomNav.map((p) => {
    if (p === "/perfil") return { path: "/perfil", label: "Perfil", icon: "user" };
    return sections.find((s) => s.path === p);
  }),
];

// Barra inferior solo en móvil: accesos al alcance del pulgar
export default function BottomNav() {
  return (
    <nav aria-label="Accesos rápidos"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-edge bg-circuit pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-4">
        {items.map((i) => (
          <li key={i.path}>
            <NavLink to={i.path} end={i.path === "/"}
              className={({ isActive }) =>
                `flex min-h-[56px] flex-col items-center justify-center gap-1 text-xs font-bold ${isActive ? "text-lime" : "text-mist/80"}`}>
              <Icon name={i.icon} className="h-5 w-5" />
              {i.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
