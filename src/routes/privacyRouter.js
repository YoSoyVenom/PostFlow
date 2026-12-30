const express = require("express");
const privacyRouter = express.Router();
const { getPrivacy } = require("../controller/pagesController");

// Ruta para cargar la página privacy
privacyRouter.get("/", getPrivacy);

module.exports = {
    privacyRouter
}