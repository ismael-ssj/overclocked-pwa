import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Placeholder from "./pages/Placeholder";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import PersonajesPage from "./pages/PersonajesPage";
import MundoPage from "./pages/MundoPage";
import ItemsPage from "./pages/ItemsPage";
import RankingPage from "./pages/RankingPage";
import LogrosPage from "./pages/LogrosPage";
import GaleriaPage from "./pages/GaleriaPage";
import CreditosPage from "./pages/CreditosPage";
import { AuthProvider } from "./context/AuthContext";
import { sections, extraRoutes } from "./data/navigation";


const pages = [...sections.filter((s) => s.path !== "/"), ...extraRoutes];

// Páginas ya construidas; el resto usa la página temporal
const built = {
  "/mundo": <MundoPage />,
  "/items": <ItemsPage />,
  "/ranking": <RankingPage />,
  "/logros": <LogrosPage />,
  "/galeria": <GaleriaPage />,
  "/creditos": <CreditosPage />,
  "/personajes": <PersonajesPage />,
  "/login": <LoginPage />,
  "/perfil": <ProfilePage />,
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      ...pages.map((p) => ({
        path: p.path.slice(1),
        element: built[p.path] ?? <Placeholder title={p.title} desc={p.desc} />,
      })),
      { path: "*", element: <Placeholder title="Página no encontrada" desc="Esta ruta no existe. Vuelve al inicio desde el menú." /> },
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
