import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import VeiculoContext from "./VeiculoContext";
import Tabela from "./Tabela";
import Formulario from "./Formulario";
import Carregando from "../../comuns/Carregando";
import {
  getVeiculosAPI,
  deleteVeiculoPorIdAPI,
  cadastraVeiculoAPI,
} from "../../../servicos/VeiculoServico";
import { getClientesAPI } from "../../../servicos/ClienteServico";
import { isAdmin, logout } from "../../../seguranca/Autenticacao";
import WithAuth from "../../../seguranca/WithAuth";

function Veiculo() {
  const [alerta, setAlerta] = useState({ status: "", message: "" });
  const [listaObjetos, setListaObjetos] = useState([]);
  const [listaClientes, setListaClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [editar, setEditar] = useState(false);
  const [exibirForm, setExibirForm] = useState(false);
  const [objeto, setObjeto] = useState({
    id: "",
    placa: "",
    marca: "",
    modelo: "",
    clienteId: "",
  });
  const navigate = useNavigate();

  const recuperaVeiculos = async () => {
    try {
      setCarregando(true);
      const veiculos = await getVeiculosAPI();
      const clientes = await getClientesAPI();
      if (veiculos?.auth === false || clientes?.auth === false) {
        logout();
        navigate("/login");
        return;
      }
      setListaObjetos(Array.isArray(veiculos) ? veiculos : []);
      setListaClientes(Array.isArray(clientes) ? clientes : []);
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
    if (window.confirm("Deseja remover este veículo?")) {
      try {
        let retornoAPI = await deleteVeiculoPorIdAPI(id);
        setAlerta({ status: retornoAPI.status, message: retornoAPI.message });
        recuperaVeiculos();
      } catch (err) {
        navigate("/login");
      }
    }
  };

  const novoObjeto = () => {
    setEditar(false);
    setAlerta({ status: "", message: "" });
    setObjeto({ id: "", placa: "", marca: "", modelo: "", clienteId: "" });
    setExibirForm(true);
  };

  const editarObjeto = (id) => {
    const veiculoSelecionado = listaObjetos.find(
      (veiculo) => veiculo.id === id,
    );
    setObjeto(veiculoSelecionado);
    setEditar(true);
    setAlerta({ status: "", message: "" });
    setExibirForm(true);
  };

  const acaoCadastrar = async (e) => {
    e.preventDefault();
    const metodo = editar ? "PUT" : "POST";
    try {
      let retornoAPI = await cadastraVeiculoAPI(objeto, metodo);
      if (retornoAPI.auth === false) {
        logout();
        navigate("/login");
        return;
      }
      if (retornoAPI.status === "error") {
        setAlerta({ status: "error", message: retornoAPI.message });
      } else {
        setAlerta({ status: "success", message: "Veículo salvo com sucesso!" });
        setObjeto(retornoAPI);
        if (!editar) setEditar(true);
      }
      recuperaVeiculos();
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
    recuperaVeiculos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <VeiculoContext.Provider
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
        listaClientes,
      }}
    >
      <Carregando carregando={carregando}>
        <Tabela />
      </Carregando>
      <Formulario />
    </VeiculoContext.Provider>
  );
}

export default WithAuth(Veiculo);
