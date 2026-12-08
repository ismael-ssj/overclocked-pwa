import { Link } from "react-router-dom";
import { sections } from "../data/navigation";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-edge bg-circuit/80">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="font-pixel text-sm text-lime">OVERCLOCKED</p>
          <p className="mt-3 max-w-xs text-sm text-mist/80">
            Un robot, un mundo roto y minijuegos que solo él puede reparar.
          </p>
        </div>
        <nav aria-label="Pie de página" className="md:col-span-2">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
            {sections.slice(1).map((s) => (
              <li key={s.path}>
                <Link to={s.path} className="inline-block py-2 hover:text-lime">{s.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-edge py-4 text-center text-xs text-mist/60">
        © 2026 Overclocked. Proyecto escolar.
      </p>
    </footer>
  );
}
