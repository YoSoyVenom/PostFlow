// Importar funciones de likesService.js
const { findLike, deleteLike, createLike } = require("../services/likesService");
// Importar funciones de postsService.js
const { createPost, getPosts, deletePost, getContentPost, getPost, getProfilePosts, getTrendingPosts, searchPosts } = require("../services/postsService");

// Función que maneja la creación de publicaciones
async function createPostController(req, res) {
    try {
        const userId = req.user.id;
        const content = req.body.content;

        // Crea el post en la base de datos
        await createPost(userId, content);

        res.status(201).json({ message: "POST_CREATED" });
    } catch (error) {
        // Error de PostgreSQL
        if (error.code == "23503") {
            return res.status(401).json({ message: "INVALID_CREDENTIALS" });
        }
        return res.status(500).json({ message: error.message });
    }
}

// Función que maneja las publicaciones
async function getPostsController(req, res) {
    try {
        const userId = req.user.id;

        // Obtiene las publicaciones
        const posts = await getPosts(userId);

        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json(error.message);
    }
}

// Función que maneja eliminar una publicación
async function deletePostController(req, res) {
    try {
        const userId = req.user.id;
        const postId = req.body.post_id;

        // Elimina la publicación
        const deleted = await deletePost(userId, postId);

        // Valida que se haya eliminado
        if (!deleted) {
            return res.status(404).json({ message: "POST_NOT_FOUND" });
        }

        return res.status(200).json({ message: "SUCCESSFUL_DELETE" });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// Función que maneja el like en una publicación
async function toggleLikeController(req, res) {
    try {

        const userId = req.user.id;
        const postId = Number(req.params.post_id);

        // Valor booleano para saber si se da o quita el like
        const isLiked = await findLike(userId, postId);

        // Se da like
        if (!isLiked) {
            await createLike(userId, postId);
            return res.status(200).json({ message: "LIKE_CREATED", liked: true });
        }

        // Se quita el like
        await deleteLike(userId, postId);

        return res.status(200).json({ message: "LIKE_DELETED", liked: false});

    } catch (error) {
        // Manejo de error en PostgreSQL
        if (error.code == "23503") {
            return res.status(404).json({ message: "POST_NOT_FOUND" });
        }

        return res.status(500).json({ message: error.message });
    }
}

// Función que maneja compartir una publicación
async function sharePostController(req, res) {
    try {
        const postId = Number(req.params.post_id);

        // Obtiene el contenido de la publicación
        const contentText = await getContentPost(postId);

        return res.status(200).json({ content_text: contentText });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// Función que maneja obtener una única publicación
async function getPostController(req, res) {
    try {
        const userId = req.user.id;
        const postId = req.params.post_id;

        // Obtiene la publicación
        const post = await getPost(userId, postId);

        return res.status(200).json( post );
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// Función que maneja obtener las tendencias
async function getTrendingController(req, res) {
    try {
        // Llamado a función service que carga las tendencias.
        const trendings = await getTrendingPosts();

        return res.status(200).json(trendings);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// Función que maneja obtener las publicaciones de un perfil
async function loadPostsProfile(req, res) {
    try {
        const userId = req.user.id;
        const profileUserId = req.params.userId;

        // Obtener los posts del perfil.
        const userPosts = await getProfilePosts(userId, profileUserId);

        return res.status(200).json(userPosts);
    } catch (error) {
        return res.status(500).json(error.message);
    }
}

// Función que obtiene las publicaciones encontradas.
async function searchControllerPosts(req, res) {
    try {
        const userId = req.user.id;
        const searchText = req.query.text;

        // Resultados de búsqueda.
        const searchResults = await searchPosts(searchText, userId);

        return res.status(200).json(searchResults);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    createPostController,
    getPostsController,
    deletePostController,
    toggleLikeController,
    sharePostController,
    getPostController,
    getTrendingController,
    loadPostsProfile,
    searchControllerPosts
}