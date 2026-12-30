const pool = require("../config/db_config");

// Función que encuentra si un usuario dió like a un comentario
async function findCommentLike(userId, commentId) {
    const query = `
        SELECT like_id FROM comment_likes 
        WHERE user_id = $1 AND comment_id = $2;
    `;

    const result = await pool.query(query, [userId, commentId]);

    // Valor booleano (true si el usuario dió like o false si no es así)
    return result.rowCount > 0;
}

// Función que guarda el registro de un like
async function createCommentLike(userId, commentId) {
    const query = `
        INSERT INTO comment_likes (user_id, comment_id) VALUES ($1, $2);
    `;

    const result = await pool.query(query, [userId, commentId]);

    // Valor booleano (true si se creó el like o false si no es así)
    return result.rowCount > 0;
}

// Función que elimina un like
async function deleteCommentLike(userId, commentId) {
    const query = `
        DELETE FROM comment_likes 
        WHERE user_id = $1 AND comment_id = $2;
    `;

    const result = await pool.query(query, [userId, commentId]);

    // Valor booleano (true si se eliminó el like o false si no es así)
    return result.rowCount > 0;
}

module.exports = {
    findCommentLike,
    createCommentLike,
    deleteCommentLike
}