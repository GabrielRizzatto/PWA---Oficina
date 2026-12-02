import { getToken, limpaAutenticacao } from "../seguranca/Autenticacao";

export const apiFetch = async (endpoint, options = {}) => {
  const { authRequired = true, headers = {}, ...rest } = options;

  const requestHeaders = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (authRequired) {
    const token = getToken();
    if (token) {
      requestHeaders["authorization"] = token;
    }
  }

  const response = await fetch(
    `${process.env.REACT_APP_ENDERECO_API}${endpoint}`,
    {
      ...rest,
      headers: requestHeaders,
    },
  );

  const data = await response.json();

  if (response.status === 401 && authRequired) {
    limpaAutenticacao();
  }

  return { ok: response.ok, status: response.status, data };
};
