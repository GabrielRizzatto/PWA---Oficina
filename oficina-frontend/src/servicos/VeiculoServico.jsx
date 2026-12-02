import { apiFetch } from "./ApiFetch";

export const getVeiculosAPI = async () => {
  const { ok, data } = await apiFetch("/veiculos", { method: "GET" });
  return ok && Array.isArray(data) ? data : [];
};

export const getVeiculoPorIdAPI = async (id) => {
  const { data } = await apiFetch(`/veiculos/${id}`, { method: "GET" });
  return data;
};

export const deleteVeiculoPorIdAPI = async (id) => {
  const { data } = await apiFetch(`/veiculos/${id}`, { method: "DELETE" });
  return data;
};

export const cadastraVeiculoAPI = async (objeto, metodo) => {
  const endpoint = metodo === "PUT" ? `/veiculos/${objeto.id}` : "/veiculos";
  const payload = { ...objeto, clienteId: parseInt(objeto.clienteId) };

  const { data } = await apiFetch(endpoint, {
    method: metodo,
    body: JSON.stringify(payload),
  });
  return data;
};
