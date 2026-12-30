const express = require("express");
const { logOutController } = require("../controller/authController");
const logOutRouter = express.Router();

// Ruta para cerrar sesión
logOutRouter.post("/", logOutController);

module.exports = {
    logOutRouter
}