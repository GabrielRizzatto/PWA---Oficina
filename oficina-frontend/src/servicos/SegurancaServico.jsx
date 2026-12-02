import { apiFetch } from "./ApiFetch";

export const loginAPI = async (credenciais) => {
  const { data } = await apiFetch("/login", {
    method: "POST",
    authRequired: false,
    body: JSON.stringify(credenciais),
  });
  return data;
};

export const registrarAPI = async (usuario) => {
  const { data } = await apiFetch("/registrar", {
    method: "POST",
    authRequired: false,
    body: JSON.stringify(usuario),
  });
  return data;
};

export const getPerfilAPI = async () => {
  const { data } = await apiFetch("/perfil", {
    method: "GET",
  });
  return data;
};

export const updatePerfilAPI = async (dados) => {
  const { data } = await apiFetch("/perfil", {
    method: "PUT",
    body: JSON.stringify(dados),
  });
  return data;
};
