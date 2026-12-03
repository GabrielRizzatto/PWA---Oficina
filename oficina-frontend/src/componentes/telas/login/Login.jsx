import { useState, useEffect } from "react";
import { Navigate, Link, useLocation } from "react-router-dom";
import { gravaAutenticacao, getToken } from "../../../seguranca/Autenticacao";
import Carregando from "../../comuns/Carregando";
import Alerta from "../../comuns/Alerta";
import CampoEntrada from "../../comuns/CampoEntrada";

function Login() {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [alerta, setAlerta] = useState({ status: "", message: "" });
  const [autenticado, setAutenticado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const location = useLocation();

  const acaoLogin = async (e) => {
    e.preventDefault();

    try {
      const body = {
        cpf: cpf,
        senha: senha,
      };
      setCarregando(true);
      await fetch(`${process.env.REACT_APP_ENDERECO_API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
        .then((response) => response.json())
        .then((json) => {
          if (json.auth === false) {
            setAlerta({ status: "error", message: json.message });
          }
          if (json.auth === true) {
            setAutenticado(true);
            gravaAutenticacao(json);
          }
        });
    } catch (err) {
      console.error(err.message);
      setAlerta({ status: "error", message: err.message });
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    if (location.state?.mensagemSucesso) {
      setAlerta({ status: "success", message: location.state.mensagemSucesso });
    }
    try {
      const token = getToken();
      if (token != null) {
        setAutenticado(true);
      }
    } catch (err) {
      setAlerta({
        status: "error",
        message: err != null ? err.message : "",
      });
    }
  }, [location.state]);

  if (autenticado === true) {
    return <Navigate to="/privado" />;
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <Carregando carregando={carregando}>
            <Alerta alerta={alerta} />
            <form onSubmit={acaoLogin}>
              <h1 className="h3 mb-3 fw-normal">Login de usuário</h1>
              <CampoEntrada
                value={cpf}
                id="txtCpf"
                name="cpf"
                label="CPF"
                tipo="text"
                onchange={(e) => setCpf(e.target.value)}
                msgvalido="CPF OK"
                msginvalido="Informe o CPF"
                requerido={true}
                readonly={false}
                maxCaracteres={14}
              />
              <CampoEntrada
                value={senha}
                id="txtSenha"
                name="senha"
                label="Senha"
                tipo="password"
                onchange={(e) => setSenha(e.target.value)}
                msgvalido="Senha OK"
                msginvalido="Informe a senha"
                requerido={true}
                readonly={false}
                maxCaracteres={40}
              />
              <button className="w-100 btn btn-lg btn-primary" type="submit">
                Efetuar login
              </button>
            </form>
            <div className="text-center mt-3">
              <span>Ainda não possui login? </span>
              <Link to="/registrar">Criar conta</Link>
            </div>
          </Carregando>
        </div>
      </div>
    </div>
  );
}

export default Login;
