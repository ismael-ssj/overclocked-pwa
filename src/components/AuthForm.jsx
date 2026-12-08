import { useId, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authErrorMessage } from "../utils/authErrors";

const inputCls =
  "w-full min-h-[48px] bg-circuit border-2 border-edge px-3 py-2 text-base text-mist placeholder:text-mist/40 focus:border-lime focus:outline-none";
const labelCls = "mb-1 block text-sm font-bold text-mist";

function PasswordField({ id, label, value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      <div className="relative">
        <input id={id} type={show ? "text" : "password"} value={value} onChange={onChange}
          autoComplete={autoComplete} required minLength={6} className={`${inputCls} pr-24`} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show}
          className="absolute inset-y-0 right-0 px-3 text-xs font-bold text-cyan hover:text-lime">
          {show ? "Ocultar" : "Mostrar"}
        </button>
      </div>
    </div>
  );
}

const TABS = [["login", "Iniciar sesión"], ["registro", "Crear cuenta"]];

export default function AuthForm({ initialTab = "login", onSuccess }) {
  const uid = useId();
  const { firebaseReady, login, register, loginGoogle, resetPassword } = useAuth();
  const [tab, setTab] = useState(initialTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const switchTab = (t) => { setTab(t); setError(""); setInfo(""); };

  const run = async (fn) => {
    setBusy(true); setError(""); setInfo("");
    try { await fn(); onSuccess?.(); }
    catch (err) { setError(authErrorMessage(err)); }
    finally { setBusy(false); }
  };

  const submit = (e) => {
    e.preventDefault();
    if (tab === "login") return run(() => login(email.trim(), password));
    const n = name.trim();
    if (n.length < 3 || n.length > 16) return setError("El nombre de jugador debe tener entre 3 y 16 caracteres.");
    if (password !== confirm) return setError("Las contraseñas no coinciden.");
    return run(() => register(n, email.trim(), password));
  };

  const forgot = async () => {
    if (!email.trim()) return setError("Escribe tu correo en el campo de arriba y vuelve a pulsar.");
    setBusy(true); setError(""); setInfo("");
    try {
      await resetPassword(email.trim());
      setInfo("Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña.");
    } catch (err) { setError(authErrorMessage(err)); }
    finally { setBusy(false); }
  };

  const isLogin = tab === "login";

  return (
    <div>
      <div role="tablist" aria-label="Acceso" className="mb-5 grid grid-cols-2 border-2 border-edge">
        {TABS.map(([key, label]) => (
          <button key={key} type="button" role="tab" id={`${uid}-tab-${key}`}
            aria-selected={tab === key} aria-controls={`${uid}-panel`} onClick={() => switchTab(key)}
            className={`min-h-[48px] px-2 text-sm font-bold transition-colors ${tab === key ? "bg-lime text-circuit" : "text-mist hover:bg-edge"}`}>
            {label}
          </button>
        ))}
      </div>

      <form id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} onSubmit={submit} className="space-y-4">
        {!firebaseReady && (
          <p className="bg-amber px-3 py-2 text-sm font-bold text-circuit">
            Firebase aún no está configurado: crea el archivo .env (ver README).
          </p>
        )}

        {!isLogin && (
          <div>
            <label htmlFor={`${uid}-name`} className={labelCls}>Nombre de jugador</label>
            <input id={`${uid}-name`} type="text" value={name} onChange={(e) => setName(e.target.value)}
              autoComplete="nickname" maxLength={16} required placeholder="Ej. RoboFixer" className={inputCls} />
          </div>
        )}

        <div>
          <label htmlFor={`${uid}-email`} className={labelCls}>Correo electrónico</label>
          <input id={`${uid}-email`} type="email" inputMode="email" value={email}
            onChange={(e) => setEmail(e.target.value)} autoComplete="email" required
            placeholder="tucorreo@ejemplo.com" className={inputCls} />
        </div>

        <PasswordField id={`${uid}-pass`} label="Contraseña" value={password}
          onChange={(e) => setPassword(e.target.value)} autoComplete={isLogin ? "current-password" : "new-password"} />

        {!isLogin && (
          <PasswordField id={`${uid}-pass2`} label="Repite la contraseña" value={confirm}
            onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        )}

        {error && (
          <p role="alert" className="border-l-4 border-red-400 bg-red-950/50 px-3 py-2 text-sm text-red-200">{error}</p>
        )}
        {info && (
          <p role="status" className="border-l-4 border-lime bg-circuit px-3 py-2 text-sm text-mist">{info}</p>
        )}

        <button type="submit" disabled={busy || !firebaseReady}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50">
          {busy ? "Un momento…" : isLogin ? "Iniciar sesión" : "Crear cuenta"}
        </button>

        {isLogin && (
          <button type="button" onClick={forgot} disabled={busy || !firebaseReady}
            className="block min-h-[44px] w-full text-center text-sm font-bold text-cyan hover:text-lime disabled:opacity-50">
            ¿Olvidaste tu contraseña?
          </button>
        )}

        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-mist/50" aria-hidden="true">
          <span className="h-px flex-1 bg-edge" /> o <span className="h-px flex-1 bg-edge" />
        </div>

        <button type="button" onClick={() => run(loginGoogle)} disabled={busy || !firebaseReady}
          className="btn btn-ghost w-full disabled:cursor-not-allowed disabled:opacity-50">
          Continuar con Google
        </button>
      </form>
    </div>
  );
}
