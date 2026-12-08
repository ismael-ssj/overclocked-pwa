import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { MINIJUEGOS_DATA } from "../data/minijuegosData";

const ACCENT_STYLES = {
  lime: {
    panel: "panel-lime",
    badge: "bg-lime text-circuit",
    title: "text-lime",
    itemBorder: "border-lime/50",
  },
  cyan: {
    panel: "border-cyan",
    badge: "bg-cyan text-circuit",
    title: "text-cyan",
    itemBorder: "border-cyan/50",
  },
  amber: {
    panel: "border-amber",
    badge: "bg-amber text-circuit",
    title: "text-amber",
    itemBorder: "border-amber/50",
  },
};

export default function MinijuegosPage() {
  return (
    <div className="container-page py-10">
      <header className="mb-8 border-b-2 border-edge pb-6">
        <p className="font-pixel text-xs text-lime">SISTEMAS DE REPARACIÓN</p>
        <h1 className="mt-2 font-pixel text-xl text-mist sm:text-2xl">MINIJUEGOS</h1>
        <p className="mt-3 max-w-2xl text-base text-mist/80">
          Cada terminal dañada activa un reto técnico distinto. Superarlos desbloquea mejoras permanentes para tu robot.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {MINIJUEGOS_DATA.map((mj) => {
          const st = ACCENT_STYLES[mj.acento] ?? ACCENT_STYLES.lime;
          return (
            <article
              key={mj.id}
              className={`panel ${st.panel} flex flex-col justify-between p-5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-1 text-xs font-bold uppercase ${st.badge}`}>
                    {mj.etiqueta}
                  </span>
                  <Icon name="chip" className={`h-5 w-5 ${st.title}`} />
                </div>

                <h2 className={`mt-4 font-pixel text-sm leading-relaxed ${st.title}`}>
                  {mj.nombre}
                </h2>

                <div className="mt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-mist/60">
                    De qué trata
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-mist">
                    {mj.deQueTrata}
                  </p>
                </div>
              </div>

              <div className={`mt-6 border-t-2 ${st.itemBorder} pt-4`}>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-mist/60">
                  Recompensa
                </span>
                <p className="mt-1 text-sm font-bold text-mist">
                  <span className={st.title}>{mj.item.nombre}:</span> {mj.item.efecto}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex justify-end">
        <Link to="/items" className="btn btn-primary">
          Ver apartado de Items
        </Link>
      </div>
    </div>
  );
}
