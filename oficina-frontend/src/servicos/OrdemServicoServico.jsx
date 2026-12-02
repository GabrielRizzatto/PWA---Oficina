import { apiFetch } from "./ApiFetch";

export const getOrdensServicoAPI = async () => {
  const { ok, data } = await apiFetch("/ordens", { method: "GET" });
  return ok && Array.isArray(data) ? data : [];
};

export const deleteOrdemServicoPorIdAPI = async (id) => {
  const { data } = await apiFetch(`/ordens/${id}`, { method: "DELETE" });
  return data;
};

export const cadastraOrdemServicoAPI = async (objeto, metodo) => {
  const endpoint = metodo === "PUT" ? `/ordens/${objeto.id}` : "/ordens";
  const payload = { ...objeto, veiculoId: parseInt(objeto.veiculoId) };

  const { data } = await apiFetch(endpoint, {
    method: metodo,
    body: JSON.stringify(payload),
  });
  return data;
};
