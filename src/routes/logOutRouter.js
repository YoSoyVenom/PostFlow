const express = require("express");
const { logOutController } = require("../controllers/authController");
const logOutRouter = express.Router();

// Ruta para cerrar sesión
logOutRouter.post("/", logOutController);

module.exports = {
    logOutRouter
}