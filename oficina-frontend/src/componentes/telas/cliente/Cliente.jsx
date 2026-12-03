import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ClienteContext from "./ClienteContext";
import Tabela from "./Tabela";
import Formulario from "./Formulario";
import Carregando from "../../comuns/Carregando";
import {
  getClientesAPI,
  deleteClientePorIdAPI,
  cadastraClienteAPI,
} from "../../../servicos/ClienteServico";
import { isAdmin, logout } from "../../../seguranca/Autenticacao";
import WithAuth from "../../../seguranca/WithAuth";

function Cliente() {
  const [alerta, setAlerta] = useState({ status: "", message: "" });
  const [listaObjetos, setListaObjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [editar, setEditar] = useState(false);
  const [exibirForm, setExibirForm] = useState(false);
  const [objeto, setObjeto] = useState({ id: "", nome: "", contato: "" });
  const navigate = useNavigate();

  const recuperaClientes = async () => {
    try {
      setCarregando(true);
      const dados = await getClientesAPI();
      if (dados?.auth === false) {
        logout();
        navigate("/login");
        return;
      }
      setListaObjetos(Array.isArray(dados) ? dados : []);
      setCarregando(false);
    } catch (err) {
      navigate("/login");
    }
  };

  const remover = async (id) => {
    if (!isAdmin()) {
      setAlerta({
        status: "error",
        message: "Somente administradores podem remover registros.",
      });
      return;
    }
    if (
      window.confirm(
        "Deseja remover este cliente? Lembre-se que ele não pode ter veículos vinculados.",
      )
    ) {
      try {
        let retornoAPI = await deleteClientePorIdAPI(id);
        setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
        recuperaClientes();
      } catch (err) {
        navigate("/login");
      }
    }
  };

  const novoObjeto = () => {
    setEditar(false);
    setAlerta({ status: "", message: "" });
    setObjeto({ id: "", nome: "", contato: "" });
    setExibirForm(true);
  };

  const editarObjeto = (id) => {
    const clienteSelecionado = listaObjetos.find(
      (cliente) => cliente.id === id,
    );
    setObjeto(clienteSelecionado);
    setEditar(true);
    setAlerta({ status: "", message: "" });
    setExibirForm(true);
  };

  const acaoCadastrar = async (e) => {
    e.preventDefault();
    const metodo = editar ? "PUT" : "POST";
    try {
      let retornoAPI = await cadastraClienteAPI(objeto, metodo);
      if (retornoAPI.auth === false) {
        logout();
        navigate("/login");
        return;
      }
      if (retornoAPI.status === "error") {
        setAlerta({ status: "error", message: retornoAPI.message });
      } else {
        setAlerta({ status: "success", message: "Cliente salvo com sucesso!" });
        setObjeto(retornoAPI);
        if (!editar) {
          setEditar(true);
        }
      }
      recuperaClientes();
    } catch (err) {
      navigate("/login");
    }
  };

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setObjeto({ ...objeto, [name]: value });
  };

  useEffect(() => {
    recuperaClientes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ClienteContext.Provider
      value={{
        listaObjetos,
        alerta,
        remover,
        objeto,
        editarObjeto,
        acaoCadastrar,
        handleChange,
        novoObjeto,
        exibirForm,
        setExibirForm,
      }}
    >
      <Carregando carregando={carregando}>
        <Tabela />
      </Carregando>
      <Formulario />
    </ClienteContext.Provider>
  );
}

export default WithAuth(Cliente);
