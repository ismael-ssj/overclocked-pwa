import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import OfflineBanner from "./OfflineBanner";
import UpdateToast from "./UpdateToast";
import AuthModal from "./AuthModal";

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-amber focus:px-3 focus:py-2 focus:text-circuit">
        Saltar al contenido
      </a>
      <Navbar />
      <OfflineBanner />
      {/* pb extra en móvil para que la barra inferior no tape contenido */}
      <main id="contenido" className="flex-1 pb-24 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <UpdateToast />
      <AuthModal />
      <ScrollRestoration />
    </div>
  );
}
