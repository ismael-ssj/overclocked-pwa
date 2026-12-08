import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import RankingPreview from "../components/RankingPreview";
import RunnerStrip from "../components/RunnerStrip";
import SectionTitle from "../components/SectionTitle";
import { juego } from "../data/juego";
import { sections } from "../data/navigation";
import { MINIJUEGOS_DATA, ITEMS_DATA } from "../data/minijuegosData";

const accesos = sections.filter((s) => !["/", "/creditos", "/ranking"].includes(s.path));

const ACENTO_CLASES = {
  lime: {
    badge: "bg-lime text-circuit",
    estado: "bg-amber text-circuit",
    titulo: "text-lime",
    bordeItem: "border-lime/40",
    bordeImg: "border-lime/30",
    tag: "border-lime/50 text-lime",
  },
  cyan: {
    badge: "bg-cyan text-circuit",
    estado: "bg-amber text-circuit",
    titulo: "text-cyan",
    bordeItem: "border-cyan/40",
    bordeImg: "border-cyan/30",
    tag: "border-cyan/50 text-cyan",
  },
  amber: {
    badge: "bg-amber text-circuit",
    estado: "bg-amber text-circuit",
    titulo: "text-amber",
    bordeItem: "border-amber/40",
    bordeImg: "border-amber/30",
    tag: "border-amber/50 text-amber",
  },
};

export default function Home() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section aria-labelledby="titulo">
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-cyan">
              Videojuego 2D
            </p>
            <h1 id="titulo" className="font-pixel text-3xl leading-tight text-lime sm:text-5xl">
              OVER<wbr />CLOCKED
            </h1>
            <p className="mt-6 max-w-prose text-lg text-mist sm:text-xl">{juego.tagline}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#descargar" className="btn btn-primary">Descargar APK</a>
              <a href="#sinopsis" className="btn btn-ghost">Conocer la historia</a>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {juego.stats.map((s) => (
                <div key={s.etiqueta} className="border-l-2 border-lime pl-3">
                  <dt className="text-xs text-mist/70">{s.etiqueta}</dt>
                  <dd className="font-pixel text-xs text-lime sm:text-sm">{s.valor}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="panel panel-lime overflow-hidden">
            <img src="/img/ciudadela.jpg" width="1599" height="899" loading="eager" decoding="async"
                 alt="Captura de Overclocked: plataformas metálicas con circuitos verdes y turquesa"
                 className="aspect-video w-full object-cover" />
          </figure>
        </div>
      </section>

      <RunnerStrip />

      {/* ───────── SINOPSIS ───────── */}
      <section id="sinopsis" className="container-page scroll-mt-20 py-16" aria-labelledby="sinopsis-t">
        <SectionTitle kicker="La historia">
          <span id="sinopsis-t">Sinopsis</span>
        </SectionTitle>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-relaxed text-mist sm:text-lg">
            {juego.sinopsis.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="panel p-6">
            <h3 className="mb-5 font-pixel text-xs text-amber">TU MISIÓN</h3>
            <ol className="space-y-5">
              {juego.mision.map((m, i) => (
                <li key={m.titulo} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-lime font-pixel text-xs text-circuit">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-mist">{m.titulo}</p>
                    <p className="text-sm text-mist/75">{m.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────── MINIJUEGOS E ITEMS ───────── */}
      <section id="minijuegos" className="border-y-2 border-edge bg-panel/40 py-16 scroll-mt-20" aria-labelledby="mini-t">
        <div className="container-page">
          <SectionTitle kicker="Tu objetivo">
            <span id="mini-t">Minijuegos por reparar</span>
          </SectionTitle>

          <ul className="grid gap-6 md:grid-cols-3">
            {MINIJUEGOS_DATA.map((m) => {
              const st = ACENTO_CLASES[m.acento] ?? ACENTO_CLASES.lime;
              return (
                <li key={m.id} className="panel flex flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-1 text-xs font-bold uppercase ${st.badge}`}>
                        {m.etiqueta}
                      </span>
                      <span className="text-cyan"><Icon name="chip" className="h-7 w-7" /></span>
                    </div>

                    <div className="mt-2">
                      <span className={`inline-block px-2 py-0.5 text-[11px] font-bold uppercase ${st.estado}`}>
                        Averiado
                      </span>
                    </div>

                    <h3 className={`mt-3 font-pixel text-sm leading-relaxed ${st.titulo}`}>
                      {m.nombre}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-mist/85">
                      {m.deQueTrata}
                    </p>

                    <figure className={`mt-4 overflow-hidden rounded border ${st.bordeImg} bg-circuit/80`}>
                      <img
                        src={m.imagen}
                        alt={m.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full object-cover"
                      />
                    </figure>
                  </div>

                  <div className={`border-t ${st.bordeItem} pt-3 text-sm`}>
                    <span className={`font-bold ${st.titulo}`}>Item: {m.item.nombre}:</span>{" "}
                    <span className="text-mist">{m.item.efecto}</span>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Apartado de Items dentro de Minijuegos en el inicio */}
          <div id="items" className="mt-12 scroll-mt-20">
            <h3 className="mb-4 font-pixel text-xs text-lime">ITEMS</h3>
            <ul className="grid gap-4 md:grid-cols-3">
              {ITEMS_DATA.map((item) => {
                const st = ACENTO_CLASES[item.acento] ?? ACENTO_CLASES.lime;
                return (
                  <li key={item.id} className="panel flex flex-col justify-between p-4">
                    <div>
                      <span className={`inline-block border px-2 py-0.5 text-[11px] font-bold uppercase ${st.tag}`}>
                        {item.origenEtiqueta} · {item.origenNombre}
                      </span>
                      <p className={`mt-3 font-bold text-base ${st.titulo}`}>
                        {item.nombre}: <span className="font-normal text-mist">{item.efecto}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-8">
            <Link to="/mundo" className="font-bold text-cyan hover:text-lime">Explorar el mundo →</Link>
          </p>
        </div>
      </section>

      {/* ───────── DESCUBRE ───────── */}
      <section className="container-page py-16" aria-labelledby="desc-t">
        <SectionTitle kicker="Todo sobre el juego">
          <span id="desc-t">Descubre Overclocked</span>
        </SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {accesos.map((s) => (
            <li key={s.path}>
              <Link to={s.path} className="panel group flex h-full items-start gap-4 p-5 transition-colors hover:bg-edge">
                <span className="text-cyan group-hover:text-lime"><Icon name={s.icon} className="h-8 w-8" /></span>
                <span>
                  <span className="block font-bold text-mist">{s.label}</span>
                  <span className="mt-1 block text-sm text-mist/75">{s.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── RANKING (vista previa) ───────── */}
      <section className="border-y-2 border-edge bg-panel/40 py-16" aria-labelledby="rank-t">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle kicker="Compite">
              <span id="rank-t">Ranking de jugadores</span>
            </SectionTitle>
            <p className="max-w-prose text-mist sm:text-lg">
              Crea tu cuenta, juega y sube tu puntuación. Tu progreso se guarda y aparece en el ranking
              tanto en el juego como en la web.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/ranking" className="btn btn-primary">Ver ranking</Link>
              <Link to="/login" className="btn btn-ghost">Crear cuenta</Link>
            </div>
          </div>

          <RankingPreview />
        </div>
      </section>

      {/* ───────── NOVEDADES ───────── */}
      <section className="container-page py-16" aria-labelledby="nov-t">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle kicker="Al día">
            <span id="nov-t">Novedades</span>
          </SectionTitle>
          <Link to="/novedades" className="mb-8 py-2 text-sm font-bold text-cyan hover:text-lime">Ver más</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {juego.novedades.map((n) => (
            <article key={n.titulo} className="panel p-5">
              <p className="text-xs text-amber">{n.fecha}</p>
              <h3 className="mt-1 text-lg font-bold text-mist">{n.titulo}</h3>
              <p className="mt-2 text-sm text-mist/80">{n.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── DESCARGA ───────── */}
      <section id="descargar" className="container-page scroll-mt-20 pb-8" aria-labelledby="down-t">
        <div className="panel panel-lime grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 id="down-t" className="font-pixel text-lg leading-relaxed text-lime sm:text-2xl">
              Juega Overclocked
            </h2>
            <p className="mt-4 text-mist sm:text-lg">
              Descarga la app para Android o instala esta página como aplicación desde tu navegador.
            </p>
          </div>
          <ul className="space-y-4">
            <li className="flex items-center gap-4">
              <span className="text-lime"><Icon name="robot" className="h-8 w-8" /></span>
              <div className="flex-1">
                <p className="font-bold text-mist">App para Android</p>
                <p className="text-sm text-mist/75">Archivo APK</p>
              </div>
              <a href={juego.apkUrl} download="Overclocked.zip" className="btn btn-primary">Descargar</a>
            </li>
            <li className="flex items-center gap-4">
              <span className="text-lime"><Icon name="home" className="h-8 w-8" /></span>
              <div className="flex-1">
                <p className="font-bold text-mist">Web instalable (PWA)</p>
                <p className="text-sm text-mist/75">Desde el menú del navegador, elige “Instalar”.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}