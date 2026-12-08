// Franja decorativa: tu robot corre, salta un obstáculo y recoge piezas.
// Sprites: public/img/robot-run.png (8 cuadros) y robot-jump.png.
// Se desactiva sola con "reducir movimiento" (ver index.css).
export default function RunnerStrip() {
  return (
    <div className="runner" aria-hidden="true">
      <span className="runner-coin runner-coin-a" />
      <span className="runner-coin runner-coin-b" />
      <span className="runner-box" />
      <div className="runner-bot">
        <span className="runner-sprite runner-run" />
        <span className="runner-sprite runner-jump" />
      </div>
      <div className="runner-ground" />
    </div>
  );
}
