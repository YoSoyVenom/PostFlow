const express = require("express");
const loginRouter = express.Router();
const { loginLimiter } = require("../middleware/rateLimiter");
const { validateDataLogin } = require("../schemas/schemas");
const { validateMiddleware } = require("../middleware/validateMiddleware");
const { loadLogin } = require("../controller/pagesController");
const { loginController } = require("../controller/authController");

// Cargar la página de login
loginRouter.get("/", loadLogin);

// Enviar los datos de inicio de sesión para validar que estén correctos.
loginRouter.post("/", loginLimiter, validateMiddleware(validateDataLogin), loginController);

module.exports = {
    loginRouter
};