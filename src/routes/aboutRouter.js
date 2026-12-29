const express = require("express");
const { getAbout } = require("../controllers/pagesController");
const aboutRouter = express.Router();

// Ruta para cargar la página about us
aboutRouter.get("/", getAbout);

module.exports = {
    aboutRouter
}