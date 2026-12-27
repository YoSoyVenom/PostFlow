// Función service que valida que el usuario exista en la base de datos.
const { findUserById, getRecommendations } = require("../services/userService");
const { getDataProfile } = require("../services/userService");

// Función que carga el nombre de usuario.
async function loadUserData(req, res) {
    try {
        const id = req.user.id;

        // Obtiene el usuario de la base de datos.
        const user = await findUserById(id);

        // Si el usuario no existe
        if (!user) {
            return res.status(401).json({message: "INVALID_CREDENTIAL"});
        }
    
        return res.status(200).json({
            userId: user.user_id,
            username: user.username
        });

    } catch (error) {
        res.status(500).json(error.message);
    }
}

// Función que obtiene los datos de perfil.
async function loadDataProfile(req, res) {
    try {
        // ID del usuario.
        const userId = req.params.userId;

        // Obtener los datos de perfil.
        const userData = await getDataProfile(userId);

        // Devuelve los datos de perfil.
        return res.status(200).json(userData);

    } catch (error) {
        // Manejo de error.
        return res.status(500).json(error.message);
    }
}

// Función que obtiene las recomendaciones.
async function getRecommendationsController(req, res) {
    try {
        // Id del usuario.
        const userId = req.user.id;

        // Obtiene las recomendaciones.
        const recommendations = await getRecommendations(userId);

        // Responde al FrontEnd.
        return res.status(200).json(recommendations);
    } catch (error) {
        // Manejo de errores.
        res.status(500).json({ message: error.message });
    }
}

// Exporta las funciones.
module.exports = {
    loadUserData,
    loadDataProfile,
    getRecommendationsController
}