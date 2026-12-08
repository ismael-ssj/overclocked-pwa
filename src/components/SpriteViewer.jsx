import { useState } from "react";
import "../styles/personajes.css";

// Escenario con el personaje animado + botones para cambiar de animación.
export default function SpriteViewer({ personaje }) {
  const { animaciones, nombre, escala, escalaMovil, alto, altoMovil, inicial } = personaje;
  const [id, setId] = useState(inicial ?? animaciones[0].id);
  const [pausa, setPausa] = useState(false);
  const anim = animaciones.find((a) => a.id === id) ?? animaciones[0];
  const animada = anim.frames > 1;

  const spriteStyle = {
    "--cw": anim.cw,
    "--ch": anim.ch,
    "--n": anim.frames,
    backgroundImage: `url(/img/personajes/${anim.file})`,
    animationDuration: `${anim.frames / anim.fps}s`,
    animationTimingFunction: `steps(${anim.frames})`,
    animationPlayState: pausa ? "paused" : "running",
  };

  return (
    <div>
      <div className="stage" role="img" aria-label={`${nombre}: animación ${anim.label}`}
        style={{ "--s": escala, "--sm": escalaMovil, "--stage-h": `${alto}px`, "--stage-h-sm": `${altoMovil}px` }}>
        <div className="stage-floor" />
        {/* key: reinicia la animación al cambiar de una a otra */}
        <div key={anim.id} className={`sprite ${animada ? "" : "sprite-static"}`} style={spriteStyle} />
      </div>

      <div className="border-t-2 border-edge bg-panel p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">Animaciones</p>
          {animada && (
            <button type="button" onClick={() => setPausa((p) => !p)} aria-pressed={pausa}
              className="min-h-[36px] px-2 text-xs font-bold text-amber hover:text-lime">
              {pausa ? "▶ Reproducir" : "❚❚ Pausar"}
            </button>
          )}
        </div>
        <div role="group" aria-label={`Animaciones de ${nombre}`} className="flex flex-wrap gap-2">
          {animaciones.map((a) => (
            <button key={a.id} type="button" aria-pressed={a.id === anim.id}
              onClick={() => { setId(a.id); setPausa(false); }}
              className={`min-h-[40px] px-3 text-sm font-bold transition-colors ${
                a.id === anim.id ? "bg-lime text-circuit" : "bg-circuit text-mist hover:bg-edge"}`}>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
