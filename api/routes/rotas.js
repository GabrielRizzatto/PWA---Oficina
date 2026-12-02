const { Router } = require("express");
const rotasClientes = require("./rotasCliente");
const rotasVeiculos = require("./rotasVeiculo");
const rotasOrdensServico = require("./rotasOrdemServico");
const rotasLogin = require("./rotasLogin");

const rotas = new Router();

rotas.use(rotasClientes);
rotas.use(rotasVeiculos);
rotas.use(rotasOrdensServico);
rotas.use(rotasLogin);

module.exports = rotas;
