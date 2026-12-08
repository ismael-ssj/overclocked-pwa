// Traduce los códigos de error de Firebase a mensajes claros
export function authErrorMessage(err) {
  switch (err?.code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Correo o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ese correo ya tiene una cuenta. Prueba iniciando sesión.";
    case "auth/weak-password":
      return "La contraseña es muy corta (mínimo 6 caracteres).";
    case "auth/invalid-email":
      return "El correo no es válido.";
    case "auth/network-request-failed":
      return "No hay conexión. Revisa tu internet e inténtalo de nuevo.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Espera un momento e inténtalo otra vez.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return ""; // el usuario cerró la ventana: no es un error
    case "auth/popup-blocked":
      return "Tu navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo de nuevo.";
    case "auth/operation-not-allowed":
      return "Este método de acceso no está activado en Firebase (Authentication > Sign-in method).";
    case "auth/unauthorized-domain":
      return "Este dominio no está autorizado en Firebase (Authentication > Settings > Authorized domains).";
    case "auth/configuration-not-found":
      return "Authentication no está activado en Firebase. Entra a Authentication y pulsa \"Comenzar\".";
    case "auth/invalid-api-key":
      return "La API key de Firebase no es válida. Revisa el archivo .env y reinicia el servidor.";
    case "auth/not-configured":
      return "Firebase aún no está configurado. Crea el archivo .env (ver README).";
    default:
      console.error(err);
      return `Ocurrió un error${err?.code ? ` (${err.code})` : ""}. Inténtalo de nuevo.`;
  }
}
