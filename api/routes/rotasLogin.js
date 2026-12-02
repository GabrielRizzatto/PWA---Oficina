const { Router } = require("express");
const {
  login,
  registrar,
  getPerfil,
  updatePerfil,
  verificaJWT,
} = require("../controllers/segurancaController");

const rotasLogin = new Router();

rotasLogin.route("/login").post(login);
rotasLogin.route("/registrar").post(registrar);
rotasLogin
  .route("/perfil")
  .get(verificaJWT, getPerfil)
  .put(verificaJWT, updatePerfil);

module.exports = rotasLogin;
