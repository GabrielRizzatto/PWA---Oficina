import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Badge from "react-bootstrap/Badge";
import { NavLink, Outlet } from "react-router-dom";
import { getUsuario, isAdmin, logout } from "../seguranca/Autenticacao";

function MenuPrivado() {
  let usuario = null;
  try {
    usuario = getUsuario();
  } catch (err) {
    usuario = null;
  }

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <NavLink className="navbar-brand" exact="true" to="/privado">
            Oficina
          </NavLink>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavLink className="nav-link active" exact="true" to="/privado">
                Home
              </NavLink>

              {usuario && (
                <NavDropdown title="Cadastros" id="basic-nav-dropdown">
                  <NavLink
                    className="dropdown-item"
                    exact="true"
                    to="/privado/clientes"
                  >
                    Clientes
                  </NavLink>
                  <NavLink
                    className="dropdown-item"
                    exact="true"
                    to="/privado/veiculos"
                  >
                    Veículos
                  </NavLink>
                  <NavLink
                    className="dropdown-item"
                    exact="true"
                    to="/privado/ordens"
                  >
                    Ordens de Serviço
                  </NavLink>
                </NavDropdown>
              )}

              <NavLink
                className="nav-link active"
                exact="true"
                to="/privado/sobre"
              >
                Sobre
              </NavLink>
            </Nav>

            <Nav className="ms-auto">
              <NavDropdown
                title={
                  usuario ? (
                    <span>
                      Usuário: {usuario.nome}{" "}
                      <Badge bg={isAdmin() ? "danger" : "secondary"}>
                        {isAdmin() ? "Admin" : "Comum"}
                      </Badge>
                    </span>
                  ) : (
                    "Usuário"
                  )
                }
                id="usuario-nav-dropdown"
                align="end"
              >
                {usuario ? (
                  <>
                    <NavLink
                      className="dropdown-item"
                      exact="true"
                      to="/privado/perfil"
                    >
                      Meus Dados
                    </NavLink>
                    <NavDropdown.Divider />
                    <NavLink
                      className="dropdown-item"
                      exact="true"
                      to="/"
                      onClick={() => logout()}
                    >
                      Logout
                    </NavLink>
                  </>
                ) : (
                  <NavLink className="dropdown-item" exact="true" to="/login">
                    Login
                  </NavLink>
                )}
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Outlet />
    </>
  );
}

export default MenuPrivado;
