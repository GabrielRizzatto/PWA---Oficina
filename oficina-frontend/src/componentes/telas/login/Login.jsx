import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import CampoEntrada from "../../comuns/CampoEntrada";
import { loginAPI } from "../../../servicos/SegurancaServico";
import { useAuth } from "../../../seguranca/Autenticacao";

function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [alerta, setAlerta] = useState({ status: "", message: "" });
  const [carregando, setCarregando] = useState(false);

  const { entrar, isAutenticado } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const destino = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (location.state?.mensagemSucesso) {
      setAlerta({ status: "success", message: location.state.mensagemSucesso });
    }
  }, [location.state]);

  useEffect(() => {
    if (isAutenticado()) {
      navigate(destino, { replace: true });
    }
  }, [isAutenticado, navigate, destino]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerta({ status: "", message: "" });
    setCarregando(true);
    try {
      const retorno = await loginAPI({ cpf, senha });
      if (retorno.auth && retorno.token) {
        entrar(retorno);
        navigate(destino, { replace: true });
      } else {
        setAlerta({
          status: "error",
          message: retorno.message || "CPF ou senha inválidos.",
        });
      }
    } catch (err) {
      setAlerta({
        status: "error",
        message: "Erro ao conectar com o servidor: " + err.message,
      });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col xs={12} md={6} lg={5}>
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">
                <i className="bi bi-box-arrow-in-right me-2"></i>Login
              </h2>

              {alerta.message && (
                <Alert
                  variant={alerta.status === "error" ? "danger" : "success"}
                >
                  {alerta.message}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <CampoEntrada
                  id="txtCpfLogin"
                  name="cpf"
                  label="CPF"
                  tipo="text"
                  value={cpf}
                  onchange={(e) => setCpf(e.target.value)}
                  requerido={true}
                  maxCaracteres={14}
                />

                <CampoEntrada
                  id="txtSenhaLogin"
                  name="senha"
                  label="Senha"
                  tipo="password"
                  value={senha}
                  onchange={(e) => setSenha(e.target.value)}
                  requerido={true}
                  maxCaracteres={50}
                />

                <div className="d-grid gap-2 mt-3">
                  <Button variant="primary" type="submit" disabled={carregando}>
                    {carregando ? "Entrando..." : "Entrar"}
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-3">
                <span>Ainda não possui login? </span>
                <Link to="/registrar">Criar conta</Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
