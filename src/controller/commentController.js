// Importar funciones service para los likes a los comentarios
const { findCommentLike, createCommentLike, deleteCommentLike } = require("../services/commentLikeService");
// Importar funciones service para los comentarios
const { getComments, createComment, deleteComment, getAnswers } = require("../services/commentService");

// Función que obtiene los comentarios de un post
async function getCommentsController(req, res) {
    try {

        const userId = req.user.id;
        const postId = req.params.postId;

        // Obtiene los comentarios del post
        const comments = await getComments(userId, postId);

        return res.status(200).json( comments );
    } catch (error) {

        return res.status(500).json({ message: error.message });

    }
}

// Función que controla el dar like
async function toggleCommentLikeController(req, res) {
    try {

        const userId = req.user.id;
        const commentId = Number(req.params.commentId);

        // Valor booleano que decide si se agrega o se quita el like
        const isLiked = await findCommentLike(userId, commentId);

        if (!isLiked) {
            // Da like
            await createCommentLike(userId, commentId);
            // Devuelve que agregó el like
            return res.status(200).json({ message: "LIKE_CREATED", liked: true });
        }

        // Quita like
        await deleteCommentLike(userId, commentId);

        // Devuelve que se quitó el like
        return res.status(200).json({ message: "LIKE_DELETED", liked: false});

    } catch (error) {

        // Error en PostgreSQL
        if (error.code == "23503") {
            return res.status(404).json({ message: "COMMENT_NOT_FOUND" });
        }

        return res.status(500).json({ message: error.message });
    }
}

// Creación de un comentario
async function createCommentController(req, res) {
    try {
        const userId = req.user.id;
        const { postId, content, parentCommentId = null } = req.body;

        // Crea el comentario
        await createComment(userId, postId, content, parentCommentId);

        res.status(201).json({ message: "COMMENT_CREATED" });

    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}

// Función para eliminar un comentario
async function deleteCommentController(req, res) {
    try {
        const userId = req.user.id;
        const commentId = req.body.commentId;

        // Valor booleano para saber si se eliminó o no
        const deleted = await deleteComment(commentId, userId);

        if (!deleted) {
            return res.status(404).json({ message: "COMMENT_NOT_FOUND" });
        }

        // Mensaje de exito
        return res.status(200).json({ message: "SUCCESFUL_DELETE" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// Obtiene las respuestas a un comentario
async function getAnswersController(req, res) {
    try {
        const commentId = req.params.commentId;
        const userId = req.user.id;

        // Obtiene las respuestas
        const answers = await getAnswers(commentId, userId);

        // Retorna las respuestas
        return res.status(200).json( answers );
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getCommentsController,
    toggleCommentLikeController,
    createCommentController,
    deleteCommentController,
    getAnswersController
}