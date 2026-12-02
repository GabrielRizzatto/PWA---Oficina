import { createContext, useContext, useEffect, useState, useCallback } from "react";

const NOME_APP = "oficina/autenticacao";

const decodificaToken = (token) => {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

const tokenExpirado = (token) => {
  const payload = decodificaToken(token);
  if (!payload || !payload.exp) return true;
  return payload.exp * 1000 <= Date.now();
};

export const isAdminTipo = (tipo) => {
  const valor = String(tipo || "").trim().toLowerCase();
  return valor === "admin" || valor === "administrador";
};

export const getAutenticacao = () => {
  const localStorageAutenticacao = localStorage.getItem(NOME_APP);
  if (!localStorageAutenticacao) return null;

  try {
    const autenticacao = JSON.parse(localStorageAutenticacao);
    if (!autenticacao?.auth || !autenticacao?.token) {
      localStorage.removeItem(NOME_APP);
      return null;
    }
    if (tokenExpirado(autenticacao.token)) {
      localStorage.removeItem(NOME_APP);
      return null;
    }
    if (!autenticacao.funcionario) {
      const payload = decodificaToken(autenticacao.token);
      if (payload?.funcionario) {
        autenticacao.funcionario = payload.funcionario;
      }
    }
    return autenticacao;
  } catch {
    localStorage.removeItem(NOME_APP);
    return null;
  }
};

export const gravaAutenticacao = (dados) => {
  const payload = decodificaToken(dados.token);
  const sessao = {
    auth: true,
    token: dados.token,
    funcionario: dados.funcionario || payload?.funcionario || null,
  };
  localStorage.setItem(NOME_APP, JSON.stringify(sessao));
  window.dispatchEvent(new Event("authChanged"));
  return sessao;
};

export const limpaAutenticacao = () => {
  localStorage.removeItem(NOME_APP);
  window.dispatchEvent(new Event("authChanged"));
};

export const getToken = () => {
  const autenticacao = getAutenticacao();
  return autenticacao ? autenticacao.token : null;
};

export const getUsuario = () => {
  const autenticacao = getAutenticacao();
  return autenticacao ? autenticacao.funcionario : null;
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [autenticacao, setAutenticacao] = useState(() => getAutenticacao());

  const sincronizar = useCallback(() => {
    setAutenticacao(getAutenticacao());
  }, []);

  useEffect(() => {
    window.addEventListener("authChanged", sincronizar);
    window.addEventListener("storage", sincronizar);
    return () => {
      window.removeEventListener("authChanged", sincronizar);
      window.removeEventListener("storage", sincronizar);
    };
  }, [sincronizar]);

  const entrar = (dados) => {
    const sessao = gravaAutenticacao(dados);
    setAutenticacao(sessao);
  };

  const atualizarSessao = (dados) => {
    const atual = getAutenticacao();
    const sessao = gravaAutenticacao({
      token: dados.token || atual?.token,
      funcionario: dados.funcionario || atual?.funcionario,
    });
    setAutenticacao(sessao);
  };

  const sair = () => {
    limpaAutenticacao();
    setAutenticacao(null);
  };

  const isAutenticado = () => Boolean(getAutenticacao()?.token);
  const usuario = autenticacao?.funcionario || null;
  const isAdmin = () => isAdminTipo(usuario?.tipo);

  return (
    <AuthContext.Provider
      value={{
        autenticacao,
        usuario,
        isAutenticado,
        isAdmin,
        entrar,
        atualizarSessao,
        sair,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
