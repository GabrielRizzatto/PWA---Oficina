import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink, Outlet } from "react-router-dom";

function MenuPublico() {
  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <NavLink className="navbar-brand" exact="true" to="/">
            Oficina
          </NavLink>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavLink className="nav-link active" exact="true" to="/">
                Home
              </NavLink>
              <NavLink className="nav-link active" exact="true" to="/sobre">
                Sobre
              </NavLink>
            </Nav>
            <Nav className="ms-auto">
              <NavLink className="nav-link active" exact="true" to="/login">
                Login
              </NavLink>
              <NavLink className="nav-link active" exact="true" to="/registrar">
                Criar Conta
              </NavLink>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Outlet />
    </>
  );
}

export default MenuPublico;
