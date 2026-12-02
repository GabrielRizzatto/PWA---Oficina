const { Router } = require("express");
const {
  getClientes,
  addCliente,
  updateCliente,
  deleteCliente,
} = require("../controllers/clienteController");
const { verificaJWT, verificaAdmin } = require("../controllers/segurancaController");

const rotasClientes = new Router();

rotasClientes
  .route("/clientes")
  .get(verificaJWT, getClientes)
  .post(verificaJWT, addCliente);

rotasClientes
  .route("/clientes/:id")
  .put(verificaJWT, updateCliente)
  .delete(verificaJWT, verificaAdmin, deleteCliente);

module.exports = rotasClientes;
