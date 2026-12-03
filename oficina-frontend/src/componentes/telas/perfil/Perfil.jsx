import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Carregando from "../../comuns/Carregando";
import Alerta from "../../comuns/Alerta";
import CampoEntrada from "../../comuns/CampoEntrada";
import {
  getPerfilAPI,
  updatePerfilAPI,
} from "../../../servicos/SegurancaServico";
import { gravaAutenticacao, logout } from "../../../seguranca/Autenticacao";
import WithAuth from "../../../seguranca/WithAuth";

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
  const [alerta, setAlerta] = useState({ status: "", message: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const carregarPerfil = async () => {
      setCarregando(true);
      try {
        const dados = await getPerfilAPI();
        if (dados.auth === false) {
          logout();
          navigate("/login");
          return;
        }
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
        navigate("/login");
      } finally {
        setCarregando(false);
      }
    };
    carregarPerfil();
  }, [navigate]);

  const handleChange = (e) => {
    setPerfil({ ...perfil, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (perfil.senha && perfil.senha !== perfil.confirmarSenha) {
      setAlerta({
        status: "error",
        message: "A nova senha e a confirmação não coincidem.",
      });
      return;
    }

    try {
      const payload = {
        nome: perfil.nome,
        telefone: perfil.telefone,
      };
      if (perfil.senha.trim().length > 0) {
        payload.senha = perfil.senha;
      }

      const retorno = await updatePerfilAPI(payload);
      if (retorno.auth === false) {
        logout();
        navigate("/login");
        return;
      }
      if (retorno.status === "error") {
        setAlerta({ status: "error", message: retorno.message });
      } else {
        if (retorno.token) {
          gravaAutenticacao({
            auth: true,
            token: retorno.token,
            funcionario: retorno.funcionario,
          });
        }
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
      navigate("/login");
    }
  };

  const tipoDescricao =
    String(perfil.tipo).toLowerCase() === "admin" ||
    String(perfil.tipo).toLowerCase() === "administrador"
      ? "Administrador"
      : "Funcionário (Padrão)";

  return (
    <Carregando carregando={carregando}>
      <div className="container mt-4 mb-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6">
            <Alerta alerta={alerta} />
            <form onSubmit={handleSubmit}>
              <h1 className="h3 mb-3 fw-normal">Meus Dados</h1>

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
                value={tipoDescricao}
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
                msgvalido="Nome OK"
                msginvalido="Informe o nome"
                requerido={true}
                readonly={false}
                maxCaracteres={60}
              />

              <CampoEntrada
                id="txtTelefonePerfil"
                name="telefone"
                label="Telefone"
                tipo="text"
                value={perfil.telefone}
                onchange={handleChange}
                msgvalido="Telefone OK"
                msginvalido="Informe o telefone"
                requerido={true}
                readonly={false}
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
                readonly={false}
                maxCaracteres={40}
              />

              <CampoEntrada
                id="txtConfirmarSenhaPerfil"
                name="confirmarSenha"
                label="Confirmar Nova Senha"
                tipo="password"
                value={perfil.confirmarSenha}
                onchange={handleChange}
                requerido={false}
                readonly={false}
                maxCaracteres={40}
              />

              <button className="w-100 btn btn-lg btn-success" type="submit">
                Salvar Alterações
              </button>
            </form>
          </div>
        </div>
      </div>
    </Carregando>
  );
}

export default WithAuth(Perfil);
