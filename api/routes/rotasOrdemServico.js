const { Router } = require("express");
const {
  getOrdensServico,
  addOrdemServico,
  updateOrdemServico,
  deleteOrdemServico,
} = require("../controllers/ordemServicoController");
const { verificaJWT, verificaAdmin } = require("../controllers/segurancaController");

const rotasOrdensServico = new Router();

rotasOrdensServico
  .route("/ordens")
  .get(verificaJWT, getOrdensServico)
  .post(verificaJWT, addOrdemServico);

rotasOrdensServico
  .route("/ordens/:id")
  .put(verificaJWT, updateOrdemServico)
  .delete(verificaJWT, verificaAdmin, deleteOrdemServico);

module.exports = rotasOrdensServico;
