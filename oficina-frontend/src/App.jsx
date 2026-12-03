import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "@popperjs/core/dist/cjs/popper.js";
import "bootstrap/dist/js/bootstrap.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import MenuPublico from "./componentes/MenuPublico";
import MenuPrivado from "./componentes/MenuPrivado";
import Home from "./componentes/telas/Home";
import Sobre from "./componentes/telas/Sobre";
import Cliente from "./componentes/telas/cliente/Cliente";
import Veiculo from "./componentes/telas/veiculo/Veiculo";
import OrdemServico from "./componentes/telas/ordemServico/OrdemServico";
import Login from "./componentes/telas/login/Login";
import Registrar from "./componentes/telas/login/Registrar";
import Perfil from "./componentes/telas/perfil/Perfil";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MenuPublico />,
    children: [
      { index: true, element: <Home /> },
      { path: "sobre", element: <Sobre /> },
      { path: "login", element: <Login /> },
      { path: "registrar", element: <Registrar /> },
    ],
  },
  {
    path: "/privado",
    element: <MenuPrivado />,
    children: [
      { index: true, element: <Home /> },
      { path: "sobre", element: <Sobre /> },
      { path: "clientes", element: <Cliente /> },
      { path: "veiculos", element: <Veiculo /> },
      { path: "ordens", element: <OrdemServico /> },
      { path: "perfil", element: <Perfil /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
