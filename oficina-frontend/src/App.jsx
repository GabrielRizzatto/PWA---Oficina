import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@popperjs/core/dist/cjs/popper.js";
import "bootstrap/dist/js/bootstrap.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import Menu from "./componentes/Menu";
import Home from "./componentes/telas/Home";
import Sobre from "./componentes/telas/Sobre";
import Cliente from "./componentes/telas/cliente/Cliente";
import Veiculo from "./componentes/telas/veiculo/Veiculo";
import OrdemServico from "./componentes/telas/ordemServico/OrdemServico";
import Login from "./componentes/telas/login/Login";
import Registrar from "./componentes/telas/login/Registrar";
import Perfil from "./componentes/telas/perfil/Perfil";
import RotaProtegida from "./componentes/comuns/RotaProtegida";
import { AuthProvider } from "./seguranca/Autenticacao";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Menu />,
    children: [
      { index: true, element: <Home /> },
      { path: "/sobre", element: <Sobre /> },
      { path: "/login", element: <Login /> },
      { path: "/registrar", element: <Registrar /> },
      {
        path: "/perfil",
        element: (
          <RotaProtegida>
            <Perfil />
          </RotaProtegida>
        ),
      },
      {
        path: "/clientes",
        element: (
          <RotaProtegida>
            <Cliente />
          </RotaProtegida>
        ),
      },
      {
        path: "/veiculos",
        element: (
          <RotaProtegida>
            <Veiculo />
          </RotaProtegida>
        ),
      },
      {
        path: "/ordens",
        element: (
          <RotaProtegida>
            <OrdemServico />
          </RotaProtegida>
        ),
      },
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
export default App;
