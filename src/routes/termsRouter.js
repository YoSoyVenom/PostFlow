const express = require("express");
const { getTerms } = require("../controllers/pagesController");
const termsRouter = express.Router();

// Ruta que carga la página terms
termsRouter.get("/", getTerms);

module.exports = {
    termsRouter
}