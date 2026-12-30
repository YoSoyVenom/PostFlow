const pool = require("../config/db_config");

// Función que encuentra si el usuario dió like a una publicación en específico
async function findLike(userId, postId) {
    const query = `
        SELECT like_id FROM likes
        WHERE user_id = $1 AND post_id = $2
    `;

    const result = await pool.query(query, [userId, postId]);

    // Valor booleano (true si se dió like o false si no es así)
    return result.rowCount > 0;
}

// Función que crea un like a una publicación
async function createLike(userId, postId) {
    const query = `
        INSERT INTO likes (user_id, post_id)
        VALUES ($1, $2)
    `;
    
    const result = await pool.query(query, [userId, postId]);

    // Valor booleano (true si se creó el like o false si no es así)
    return result.rowCount > 0;
}

// Función que elimina un like dado a una publicación
async function deleteLike(userId, postId) {
    const query = `
        DELETE FROM likes 
        WHERE user_id = $1 AND post_id = $2
    `;

    const result = await pool.query(query, [userId, postId]);

    // Valor booleano (true si se eliminó o false si no es así)
    return result.rowCount > 0;
}

module.exports = {
    findLike,
    createLike,
    deleteLike
}