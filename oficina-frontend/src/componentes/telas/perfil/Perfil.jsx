import { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Badge from "react-bootstrap/Badge";
import CampoEntrada from "../../comuns/CampoEntrada";
import Carregando from "../../comuns/Carregando";
import {
  getPerfilAPI,
  updatePerfilAPI,
} from "../../../servicos/SegurancaServico";
import { useAuth, isAdminTipo } from "../../../seguranca/Autenticacao";

function Perfil() {
  const [perfil, setPerfil] = useState({
    cpf: "",
    tipo: "",
    nome: "",
    telefone: "",
    senha: "",
    confirmarSenha: "",
  });
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [alerta, setAlerta] = useState({ status: "", message: "" });

  const { atualizarSessao } = useAuth();

  useEffect(() => {
    const carregarPerfil = async () => {
      setCarregando(true);
      try {
        const dados = await getPerfilAPI();
        if (dados.status === "error") {
          setAlerta({ status: "error", message: dados.message });
        } else {
          setPerfil({
            cpf: dados.cpf || "",
            tipo: dados.tipo || "",
            nome: dados.nome || "",
            telefone: dados.telefone || "",
            senha: "",
            confirmarSenha: "",
          });
        }
      } catch (err) {
        setAlerta({
          status: "error",
          message: "Erro ao carregar dados do perfil: " + err.message,
        });
      } finally {
        setCarregando(false);
      }
    };
    carregarPerfil();
  }, []);

  const handleChange = (e) => {
    setPerfil({ ...perfil, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerta({ status: "", message: "" });

    if (perfil.senha && perfil.senha !== perfil.confirmarSenha) {
      setAlerta({
        status: "error",
        message: "A nova senha e a confirmação não coincidem.",
      });
      return;
    }

    setSalvando(true);
    try {
      const payload = {
        nome: perfil.nome,
        telefone: perfil.telefone,
      };
      if (perfil.senha.trim().length > 0) {
        payload.senha = perfil.senha;
      }

      const retorno = await updatePerfilAPI(payload);
      if (retorno.status === "error") {
        setAlerta({ status: "error", message: retorno.message });
      } else {
        atualizarSessao(retorno);
        setPerfil((prev) => ({
          ...prev,
          nome: retorno.funcionario?.nome ?? prev.nome,
          telefone: retorno.funcionario?.telefone ?? prev.telefone,
          senha: "",
          confirmarSenha: "",
        }));
        setAlerta({
          status: "success",
          message: retorno.message || "Dados atualizados com sucesso!",
        });
      }
    } catch (err) {
      setAlerta({
        status: "error",
        message: "Erro ao atualizar perfil: " + err.message,
      });
    } finally {
      setSalvando(false);
    }
  };

  return (
    <Carregando carregando={carregando}>
      <Container className="mt-4 mb-4">
        <Row className="justify-content-center">
          <Col xs={12} md={7} lg={6}>
            <Card className="shadow-sm">
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h2 className="mb-0">
                    <i className="bi bi-person-circle me-2"></i>Meus Dados
                  </h2>
                  <Badge bg={isAdminTipo(perfil.tipo) ? "danger" : "secondary"}>
                    {isAdminTipo(perfil.tipo)
                      ? "Administrador"
                      : "Funcionário"}
                  </Badge>
                </div>

                {alerta.message && (
                  <Alert
                    variant={alerta.status === "error" ? "danger" : "success"}
                  >
                    {alerta.message}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <CampoEntrada
                    id="txtCpfPerfil"
                    name="cpf"
                    label="CPF"
                    tipo="text"
                    value={perfil.cpf}
                    onchange={handleChange}
                    readonly={true}
                  />

                  <CampoEntrada
                    id="txtTipoPerfil"
                    name="tipo"
                    label="Tipo de Usuário"
                    tipo="text"
                    value={
                      isAdminTipo(perfil.tipo)
                        ? "Administrador"
                        : "Funcionário (Padrão)"
                    }
                    onchange={handleChange}
                    readonly={true}
                  />

                  <CampoEntrada
                    id="txtNomePerfil"
                    name="nome"
                    label="Nome"
                    tipo="text"
                    value={perfil.nome}
                    onchange={handleChange}
                    requerido={true}
                    maxCaracteres={60}
                  />

                  <CampoEntrada
                    id="txtTelefonePerfil"
                    name="telefone"
                    label="Telefone"
                    tipo="text"
                    value={perfil.telefone}
                    onchange={handleChange}
                    requerido={true}
                    maxCaracteres={20}
                  />

                  <CampoEntrada
                    id="txtSenhaPerfil"
                    name="senha"
                    label="Nova Senha (opcional)"
                    tipo="password"
                    value={perfil.senha}
                    onchange={handleChange}
                    requerido={false}
                    maxCaracteres={50}
                  />

                  <CampoEntrada
                    id="txtConfirmarSenhaPerfil"
                    name="confirmarSenha"
                    label="Confirmar Nova Senha"
                    tipo="password"
                    value={perfil.confirmarSenha}
                    onchange={handleChange}
                    requerido={false}
                    maxCaracteres={50}
                  />

                  <div className="d-grid gap-2 mt-3">
                    <Button variant="success" type="submit" disabled={salvando}>
                      {salvando ? "Salvando..." : "Salvar Alterações"}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Carregando>
  );
}

export default Perfil;
