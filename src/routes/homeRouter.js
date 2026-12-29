const express = require("express");
const homeRouter = express.Router();
const { loadHome } = require("../controllers/pagesController");
const { loadUserData, getRecommendationsController } = require("../controllers/userController")
const { requireAuth } = require("../middleware/authMiddleware");

// Cargar la página home
homeRouter.get("/", loadHome);

// Obtener los datos de usuario cuando el usuario tenga sesión.
homeRouter.get("/me", requireAuth, loadUserData);

// Obtener las tendencias del feed cuando el usuario tenga sesión.
homeRouter.get("/recommendations", requireAuth, getRecommendationsController);

module.exports = {
    homeRouter
};