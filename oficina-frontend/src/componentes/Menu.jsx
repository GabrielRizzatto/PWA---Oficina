import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import Badge from "react-bootstrap/Badge";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../seguranca/Autenticacao";

function Menu() {
  const { isAutenticado, isAdmin, usuario, sair } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    sair();
    navigate("/login");
  };

  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <NavLink
            className="navbar-brand"
            aria-current="page"
            exact="true"
            to="/"
          >
            Oficina
          </NavLink>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavLink
                className="nav-link"
                aria-current="page"
                exact="true"
                to="/"
              >
                Home
              </NavLink>

              {isAutenticado() && (
                <NavDropdown title="Cadastros" id="basic-nav-dropdown">
                  <NavLink className="dropdown-item" exact="true" to="/clientes">
                    Clientes
                  </NavLink>
                  <NavLink className="dropdown-item" exact="true" to="/veiculos">
                    Veículos
                  </NavLink>
                  <NavLink className="dropdown-item" exact="true" to="/ordens">
                    Ordens de Serviço
                  </NavLink>
                </NavDropdown>
              )}

              <NavLink
                className="nav-link"
                aria-current="page"
                exact="true"
                to="/sobre"
              >
                Sobre
              </NavLink>
            </Nav>

            <Nav className="ms-auto align-items-lg-center">
              {isAutenticado() ? (
                <NavDropdown
                  title={
                    <span>
                      <i className="bi bi-person-circle me-1"></i>
                      {usuario?.nome || usuario?.cpf}{" "}
                      <Badge bg={isAdmin() ? "danger" : "secondary"}>
                        {isAdmin() ? "Admin" : "Comum"}
                      </Badge>
                    </span>
                  }
                  id="usuario-nav-dropdown"
                  align="end"
                >
                  <NavLink className="dropdown-item" exact="true" to="/perfil">
                    <i className="bi bi-person-gear me-2"></i>Meus Dados
                  </NavLink>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>Sair
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <>
                  <NavLink className="nav-link" exact="true" to="/login">
                    Login
                  </NavLink>
                  <NavLink className="nav-link" exact="true" to="/registrar">
                    Criar Conta
                  </NavLink>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Outlet />
    </div>
  );
}

export default Menu;
