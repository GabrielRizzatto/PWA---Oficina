import { apiFetch } from "./ApiFetch";

export const getClientesAPI = async () => {
  const { ok, data } = await apiFetch("/clientes", { method: "GET" });
  return ok && Array.isArray(data) ? data : [];
};

export const getClientePorIdAPI = async (id) => {
  const { data } = await apiFetch(`/clientes/${id}`, { method: "GET" });
  return data;
};

export const deleteClientePorIdAPI = async (id) => {
  const { data } = await apiFetch(`/clientes/${id}`, { method: "DELETE" });
  return data;
};

export const cadastraClienteAPI = async (objeto, metodo) => {
  const endpoint = metodo === "PUT" ? `/clientes/${objeto.id}` : "/clientes";
  const { data } = await apiFetch(endpoint, {
    method: metodo,
    body: JSON.stringify(objeto),
  });
  return data;
};
