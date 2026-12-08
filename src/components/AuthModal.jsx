import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthForm from "./AuthForm";
import Icon from "./Icon";

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function AuthModal() {
  const { modal, closeAuth } = useAuth();
  const { pathname } = useLocation();
  const dialogRef = useRef(null);
  const open = modal.open;

  // Al navegar a otra página, se cierra
  useEffect(() => { closeAuth(); }, [pathname, closeAuth]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") return closeAuth();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const els = dialogRef.current.querySelectorAll(FOCUSABLE);
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1], active = document.activeElement;
      if (e.shiftKey && (active === first || active === dialogRef.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open, closeAuth]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button type="button" aria-label="Cerrar" tabIndex={-1} onClick={closeAuth}
        className="absolute inset-0 bg-black/75" />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="auth-title" tabIndex={-1}
        className="panel panel-lime relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto outline-none">
        <div className="flex items-center justify-between gap-3 p-5 pb-3">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center bg-mist">
              <img src="/img/robot-idle.png" alt="" width="32" height="34" className="h-8 w-auto" />
            </span>
            <h2 id="auth-title" className="font-pixel text-xs leading-relaxed text-lime">OVERCLOCKED</h2>
          </div>
          <button type="button" onClick={closeAuth} aria-label="Cerrar"
            className="grid h-11 w-11 place-items-center text-lime hover:text-amber">
            <Icon name="close" />
          </button>
        </div>
        <div className="px-5 pb-6">
          <AuthForm initialTab={modal.tab} onSuccess={closeAuth} />
        </div>
      </div>
    </div>
  );
}
