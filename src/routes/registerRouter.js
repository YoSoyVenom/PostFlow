const express = require("express");
const registerRouter = express.Router();
const { validateDataRegister } = require("../schemas/schemas");
const { validateMiddleware } = require("../middleware/validateMiddleware");
const { loadRegister } = require("../controllers/pagesController")
const { registerController } = require("../controllers/authController");

// Ruta para cargar la página de register
registerRouter.get("/", loadRegister);

// Ruta para registrarse
registerRouter.post("/", validateMiddleware(validateDataRegister), registerController);

module.exports = {
    registerRouter
};