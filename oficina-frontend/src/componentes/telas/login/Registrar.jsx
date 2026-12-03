import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Carregando from "../../comuns/Carregando";
import Alerta from "../../comuns/Alerta";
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
    <div className="container mt-4 mb-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <Carregando carregando={carregando}>
            <Alerta alerta={alerta} />
            <form onSubmit={handleSubmit}>
              <h1 className="h3 mb-3 fw-normal">Criar Login</h1>

              <CampoEntrada
                id="txtCpfReg"
                name="cpf"
                label="CPF"
                tipo="text"
                value={form.cpf}
                onchange={handleChange}
                msgvalido="CPF OK"
                msginvalido="Informe o CPF"
                requerido={true}
                readonly={false}
                maxCaracteres={14}
              />

              <CampoEntrada
                id="txtNomeReg"
                name="nome"
                label="Nome completo"
                tipo="text"
                value={form.nome}
                onchange={handleChange}
                msgvalido="Nome OK"
                msginvalido="Informe o nome"
                requerido={true}
                readonly={false}
                maxCaracteres={60}
              />

              <CampoEntrada
                id="txtTelefoneReg"
                name="telefone"
                label="Telefone"
                tipo="text"
                value={form.telefone}
                onchange={handleChange}
                msgvalido="Telefone OK"
                msginvalido="Informe o telefone"
                requerido={true}
                readonly={false}
                maxCaracteres={20}
              />

              <CampoSelect
                id="selectTipoReg"
                name="tipo"
                label="Tipo de Usuário"
                value={form.tipo}
                onchange={handleChange}
                msgvalido="Tipo OK"
                msginvalido="Selecione o tipo"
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
                msgvalido="Senha OK"
                msginvalido="Informe a senha"
                requerido={true}
                readonly={false}
                maxCaracteres={40}
              />

              <CampoEntrada
                id="txtConfirmarSenhaReg"
                name="confirmarSenha"
                label="Confirmar Senha"
                tipo="password"
                value={form.confirmarSenha}
                onchange={handleChange}
                msgvalido="Confirmação OK"
                msginvalido="Confirme a senha"
                requerido={true}
                readonly={false}
                maxCaracteres={40}
              />

              <button className="w-100 btn btn-lg btn-success" type="submit">
                Cadastrar
              </button>
            </form>

            <div className="text-center mt-3">
              <span>Já possui conta? </span>
              <Link to="/login">Fazer login</Link>
            </div>
          </Carregando>
        </div>
      </div>
    </div>
  );
}

export default Registrar;
