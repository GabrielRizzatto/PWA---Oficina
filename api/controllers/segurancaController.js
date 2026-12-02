const {
  autenticaFuncionarioDB,
  registrarFuncionarioDB,
  getPerfilDB,
  updatePerfilDB,
} = require("../usecases/segurancaUseCases");
require("dotenv-safe").config();
const jwt = require("jsonwebtoken");

const gerarToken = (funcionario) =>
  jwt.sign({ funcionario }, process.env.SECRET, {
    expiresIn: 300, // expira em 5 min
  });

const isAdmin = (tipo) => {
  const valor = String(tipo || "").trim().toLowerCase();
  return valor === "admin" || valor === "administrador";
};

const login = async (request, response) => {
  await autenticaFuncionarioDB(request.body)
    .then((funcionario) => {
      const token = gerarToken(funcionario);
      return response.json({ auth: true, token, funcionario });
    })
    .catch((err) =>
      response.status(401).json({ status: "error", auth: false, message: err }),
    );
};

const registrar = async (request, response) => {
  await registrarFuncionarioDB(request.body)
    .then((funcionario) => {
      return response.status(201).json({
        status: "success",
        message: "Usuário cadastrado com sucesso!",
        funcionario,
      });
    })
    .catch((err) =>
      response.status(400).json({ status: "error", message: err }),
    );
};

const getPerfil = async (request, response) => {
  await getPerfilDB(request.funcionario.cpf)
    .then((funcionario) => response.status(200).json(funcionario))
    .catch((err) =>
      response.status(404).json({ status: "error", message: err }),
    );
};

const updatePerfil = async (request, response) => {
  await updatePerfilDB(request.funcionario.cpf, request.body)
    .then((funcionario) => {
      const token = gerarToken(funcionario);
      return response.status(200).json({
        status: "success",
        message: "Dados atualizados com sucesso!",
        funcionario,
        token,
      });
    })
    .catch((err) =>
      response.status(400).json({ status: "error", message: err }),
    );
};

// verificação do token
function verificaJWT(request, response, next) {
  const authHeader = request.headers["authorization"];
  if (!authHeader)
    return response
      .status(401)
      .json({ status: "error", auth: false, message: "Nenhum token recebido." });

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : authHeader;

  jwt.verify(token, process.env.SECRET, function (err, decoded) {
    if (err)
      return response.status(401).json({
        status: "error",
        auth: false,
        message: "Erro ao autenticar o token.",
      });
    // Se o token for válido, salva no request para uso posterior
    request.funcionario = decoded.funcionario;
    next();
  });
}

// verificação de permissão de administrador
function verificaAdmin(request, response, next) {
  if (!request.funcionario || !isAdmin(request.funcionario.tipo)) {
    return response.status(403).json({
      status: "error",
      auth: false,
      message: "Acesso negado. Somente administradores podem remover registros.",
    });
  }
  next();
}

module.exports = {
  login,
  registrar,
  getPerfil,
  updatePerfil,
  verificaJWT,
  verificaAdmin,
};
