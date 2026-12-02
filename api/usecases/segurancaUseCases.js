const Funcionario = require("../entities/funcionarios");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const normalizarTipo = (tipo) => {
  const valor = String(tipo || "").trim().toLowerCase();
  if (valor === "admin" || valor === "administrador") {
    return "ADMIN";
  }
  return "COMUM";
};

const toEntity = (funcionario) =>
  new Funcionario(
    funcionario.cpf,
    funcionario.tipo,
    funcionario.telefone,
    funcionario.nome,
  );

const autenticaFuncionarioDB = async (body) => {
  try {
    const { cpf, senha } = body || {};

    if (!cpf || !senha) {
      throw "CPF e senha são obrigatórios.";
    }

    const funcionario = await prisma.funcionario.findFirst({
      where: {
        cpf: String(cpf).trim(),
        senha: String(senha),
      },
    });

    if (!funcionario) {
      throw "Usuário ou senha inválidos.";
    }

    return toEntity(funcionario);
  } catch (err) {
    if (typeof err === "string") throw err;
    throw "Erro ao autenticar o usuário: " + err;
  }
};

const registrarFuncionarioDB = async (body) => {
  try {
    const { cpf, tipo, telefone, nome, senha } = body || {};

    if (!cpf || !nome || !telefone || !senha) {
      throw "CPF, nome, telefone e senha são obrigatórios.";
    }

    const cpfLimpo = String(cpf).trim();
    const existente = await prisma.funcionario.findUnique({
      where: { cpf: cpfLimpo },
    });

    if (existente) {
      throw "Já existe um usuário cadastrado com este CPF.";
    }

    const novoFuncionario = await prisma.funcionario.create({
      data: {
        cpf: cpfLimpo,
        tipo: normalizarTipo(tipo),
        telefone: String(telefone).trim(),
        nome: String(nome).trim(),
        senha: String(senha),
      },
    });

    return toEntity(novoFuncionario);
  } catch (err) {
    if (typeof err === "string") throw err;
    throw "Erro ao cadastrar usuário: " + err;
  }
};

const getPerfilDB = async (cpf) => {
  try {
    const funcionario = await prisma.funcionario.findUnique({
      where: { cpf: String(cpf) },
      select: {
        cpf: true,
        tipo: true,
        telefone: true,
        nome: true,
      },
    });

    if (!funcionario) {
      throw "Usuário não encontrado.";
    }

    return toEntity(funcionario);
  } catch (err) {
    if (typeof err === "string") throw err;
    throw "Erro ao buscar dados do usuário: " + err;
  }
};

const updatePerfilDB = async (cpf, body) => {
  try {
    const { nome, telefone, senha } = body || {};

    if (!nome || !telefone) {
      throw "Nome e telefone são obrigatórios.";
    }

    const dadosAtualizacao = {
      nome: String(nome).trim(),
      telefone: String(telefone).trim(),
    };

    if (senha && String(senha).trim().length > 0) {
      dadosAtualizacao.senha = String(senha);
    }

    const funcionarioAtualizado = await prisma.funcionario.update({
      where: { cpf: String(cpf) },
      data: dadosAtualizacao,
      select: {
        cpf: true,
        tipo: true,
        telefone: true,
        nome: true,
      },
    });

    return toEntity(funcionarioAtualizado);
  } catch (err) {
    if (typeof err === "string") throw err;
    throw "Erro ao atualizar dados do usuário: " + err;
  }
};

module.exports = {
  autenticaFuncionarioDB,
  registrarFuncionarioDB,
  getPerfilDB,
  updatePerfilDB,
};
