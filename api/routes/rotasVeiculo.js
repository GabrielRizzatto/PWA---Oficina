const { Router } = require("express");
const {
  getVeiculos,
  addVeiculo,
  updateVeiculo,
  deleteVeiculo,
} = require("../controllers/veiculoController");
const { verificaJWT, verificaAdmin } = require("../controllers/segurancaController");

const rotasVeiculos = new Router();

rotasVeiculos
  .route("/veiculos")
  .get(verificaJWT, getVeiculos)
  .post(verificaJWT, addVeiculo);

rotasVeiculos
  .route("/veiculos/:id")
  .put(verificaJWT, updateVeiculo)
  .delete(verificaJWT, verificaAdmin, deleteVeiculo);

module.exports = rotasVeiculos;
