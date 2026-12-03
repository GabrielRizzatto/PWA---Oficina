import { getToken } from "../seguranca/Autenticacao";

export const loginAPI = async (credenciais) => {
  const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credenciais),
  });
  return await response.json();
};

export const registrarAPI = async (usuario) => {
  const response = await fetch(
    `${process.env.REACT_APP_ENDERECO_API}/registrar`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario),
    },
  );
  return await response.json();
};

export const getPerfilAPI = async () => {
  const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/perfil`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      authorization: getToken(),
    },
  });
  return await response.json();
};

export const updatePerfilAPI = async (dados) => {
  const response = await fetch(`${process.env.REACT_APP_ENDERECO_API}/perfil`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      authorization: getToken(),
    },
    body: JSON.stringify(dados),
  });
  return await response.json();
};
