import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  updateProfile, signOut, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail,
} from "firebase/auth";
import { auth, firebaseReady } from "../firebase";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// Lanza un error con código propio si Firebase no está configurado
function needAuth() {
  if (!auth) {
    const e = new Error("Firebase no configurado");
    e.code = "auth/not-configured";
    throw e;
  }
  return auth;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(firebaseReady);
  const [modal, setModal] = useState({ open: false, tab: "login" });
  const [tick, setTick] = useState(0); // fuerza re-render al cambiar el nombre

  useEffect(() => {
    if (!auth) { setLoading(false); return; }
    return onAuthStateChanged(auth, (u) => { setUser(u); setLoading(false); });
  }, []);

  const openAuth = useCallback((tab = "login") => setModal({ open: true, tab }), []);
  const closeAuth = useCallback(() => setModal((m) => (m.open ? { ...m, open: false } : m)), []);

  const value = useMemo(() => ({
    user, loading, firebaseReady, modal, openAuth, closeAuth,
    login: (email, password) => signInWithEmailAndPassword(needAuth(), email, password),
    register: async (name, email, password) => {
      const cred = await createUserWithEmailAndPassword(needAuth(), email, password);
      await updateProfile(cred.user, { displayName: name });
      setTick((t) => t + 1);
    },
    loginGoogle: () => signInWithPopup(needAuth(), new GoogleAuthProvider()),
    resetPassword: (email) => sendPasswordResetEmail(needAuth(), email),
    logout: () => (auth ? signOut(auth) : Promise.resolve()),
  }), [user, loading, modal, tick, openAuth, closeAuth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
