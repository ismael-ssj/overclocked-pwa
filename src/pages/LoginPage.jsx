import { Navigate, useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;
  if (user) return <Navigate to="/perfil" replace />;

  return (
    <>
      <PageHeader title="Acceso" desc="Inicia sesión o crea tu cuenta para guardar tu progreso y aparecer en el ranking." />
      <div className="container-page py-10">
        <div className="panel panel-lime mx-auto max-w-md p-6">
          <AuthForm onSuccess={() => navigate("/perfil")} />
        </div>
      </div>
    </>
  );
}
