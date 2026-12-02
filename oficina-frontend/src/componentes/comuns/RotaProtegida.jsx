import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../seguranca/Autenticacao";

function RotaProtegida({ children }) {
  const { isAutenticado } = useAuth();
  const location = useLocation();

  if (!isAutenticado()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default RotaProtegida;
