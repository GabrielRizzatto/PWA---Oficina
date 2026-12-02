import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import CampoEntrada from "../../comuns/CampoEntrada";
import CampoSelect from "../../comuns/CampoSelect";
import { registrarAPI } from "../../../servicos/SegurancaServico";

function Registrar() {
  const [form, setForm] = useState({
    cpf: "",
    nome: "",
    telefone: "",
    tipo: "COMUM",
    senha: "",
    confirmarSenha: "",
  });
  const [alerta, setAlerta] = useState({ status: "", message: "" });
  const [carregando, setCarregando] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerta({ status: "", message: "" });

    if (form.senha !== form.confirmarSenha) {
      setAlerta({ status: "error", message: "As senhas não coincidem." });
      return;
    }

    setCarregando(true);
    try {
      const retorno = await registrarAPI({
        cpf: form.cpf,
        nome: form.nome,
        telefone: form.telefone,
        tipo: form.tipo,
        senha: form.senha,
      });

      if (retorno.status === "error") {
        setAlerta({ status: "error", message: retorno.message });
      } else {
        navigate("/login", {
          state: {
            mensagemSucesso:
              "Conta criada com sucesso! Faça login para continuar.",
          },
        });
      }
    } catch (err) {
      setAlerta({
        status: "error",
        message: "Erro ao criar conta: " + err.message,
      });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <Container className="mt-4 mb-4">
      <Row className="justify-content-center">
        <Col xs={12} md={7} lg={6}>
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">
                <i className="bi bi-person-plus me-2"></i>Criar Login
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
                  id="txtCpfReg"
                  name="cpf"
                  label="CPF"
                  tipo="text"
                  value={form.cpf}
                  onchange={handleChange}
                  requerido={true}
                  maxCaracteres={14}
                />

                <CampoEntrada
                  id="txtNomeReg"
                  name="nome"
                  label="Nome completo"
                  tipo="text"
                  value={form.nome}
                  onchange={handleChange}
                  requerido={true}
                  maxCaracteres={60}
                />

                <CampoEntrada
                  id="txtTelefoneReg"
                  name="telefone"
                  label="Telefone"
                  tipo="text"
                  value={form.telefone}
                  onchange={handleChange}
                  requerido={true}
                  maxCaracteres={20}
                />

                <CampoSelect
                  id="selectTipoReg"
                  name="tipo"
                  label="Tipo de Usuário"
                  value={form.tipo}
                  onchange={handleChange}
                  requerido={true}
                >
                  <option value="COMUM">Funcionário (Padrão)</option>
                  <option value="ADMIN">Administrador</option>
                </CampoSelect>

                <CampoEntrada
                  id="txtSenhaReg"
                  name="senha"
                  label="Senha"
                  tipo="password"
                  value={form.senha}
                  onchange={handleChange}
                  requerido={true}
                  maxCaracteres={50}
                />

                <CampoEntrada
                  id="txtConfirmarSenhaReg"
                  name="confirmarSenha"
                  label="Confirmar Senha"
                  tipo="password"
                  value={form.confirmarSenha}
                  onchange={handleChange}
                  requerido={true}
                  maxCaracteres={50}
                />

                <div className="d-grid gap-2 mt-3">
                  <Button variant="success" type="submit" disabled={carregando}>
                    {carregando ? "Cadastrando..." : "Cadastrar"}
                  </Button>
                </div>
              </Form>

              <div className="text-center mt-3">
                <span>Já possui conta? </span>
                <Link to="/login">Fazer login</Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Registrar;
