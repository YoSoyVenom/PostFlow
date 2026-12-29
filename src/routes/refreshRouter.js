const express = require("express");
const refreshRouter = express.Router();
const { checkRefreshCookie } = require("../middleware/checkRefreshCookie");
const { refreshController } = require("../controllers/authController");

// Ruta para refrescar la sesión del usuario
refreshRouter.post("/", checkRefreshCookie, refreshController);

module.exports = {
    refreshRouter
}