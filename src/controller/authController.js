// Importar funciones de userService.js
const { findUserByEmail, createUser, findUserById } = require("../services/userService");
// Importar funciones de refreshTokenService.js
const { createRefreshToken, deleteCurrentRefreshToken, findRefreshToken } = require("../services/refreshTokenService");
// Importar variables de entorno.
const { ACCESS_SECRET_KEY, REFRESH_SECRET_KEY } = require("../config/jwt");
// Importar librerias
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Función que maneja el login
async function loginController(req, res) {

    try {
        // Datos de la petición
        const { email, password } = req.body;

        // Busca el usuario en la base de datos
        const user = await findUserByEmail(email);

        // El usuario no existe
        if (!user) {
            return res.status(401).json({ message: "INVALID_CREDENTIALS" });
        }

        // Verifica que la contraseña sea correcta
        const isValidPassword = await bcrypt.compare(password, user.password_hash);

        // La contraseña es incorrecta
        if (!isValidPassword) {
            return res.status(401).json({ message: "INVALID_CREDENTIALS" });
        }

        // PayLoad para crear el access y refresh token
        const payload = { id: user.user_id };

        const accessToken = jwt.sign(
            payload, 
            ACCESS_SECRET_KEY,
            {
                expiresIn: "15m",
            }
        );

        const refreshToken = jwt.sign(
            payload, 
            REFRESH_SECRET_KEY,
            {
                expiresIn: "7d",
            }
        );

        // Crea el refresh token en la base de datos
        await createRefreshToken(user.user_id, refreshToken);

        const cookieOptions = {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production"
        };

        res.cookie("access_token", accessToken, {
            ...cookieOptions,
            maxAge: 1000 * 60 * 15
        });

        res.cookie("refresh_token", refreshToken, {
            ...cookieOptions,
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        return res.status(200).json({ message: "SUCCESSFUL_LOGIN" });

    } catch (error) {
        
        res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });

    }
};

// Función que maneja el registro de un usuario
async function registerController(req, res) {
    // Veces que encripta bcrypt
    const BCRYPT_ROUNDS = 12;

    try {

        const { username, email, password, bio } = req.body;

        // Encripta la contraseña
        const password_hash = await bcrypt.hash(password, BCRYPT_ROUNDS);

        // Crea el usuario en la base de datos
        const user_id = await createUser({
            username,
            email,
            password_hash,
            bio
        });

        // PayLoad para crear el access y refresh token
        const payload = {
            id: user_id
        };

        const accessToken = jwt.sign(
            payload,
            ACCESS_SECRET_KEY,
            {
                expiresIn: "15m"
            }
        );

        const refreshToken = jwt.sign(
            payload,
            REFRESH_SECRET_KEY,
            {
                expiresIn: "7d"
            }
        );

        // Crea una fila con el refresh token en la base de datos.
        await createRefreshToken(user_id, refreshToken);

        const cookieOptions = {
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production"
        };

        res.cookie(
            "access_token", 
            accessToken, 
            {
                ...cookieOptions,
                maxAge: 1000 * 60 * 15
            }
        );

        res.cookie(
            "refresh_token", 
            refreshToken, 
            {
                ...cookieOptions,
                maxAge: 1000 * 60 * 60 * 24 * 7
            }
        );

        return res.status(201).json({ message: "USER_CREATED_WITH_SUCCESS" });

    } catch (error) {
        // Devuelve un error cuando el usuario ya existe.
        if (error.code === 23505) {
            return res.status(409).json({ message: "SOME_DATA_EXISTS" });
        }

        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}

// Función que refresca la sesión del usuario
async function refreshController(req, res) {

    const oldRefreshToken = req.cookies.refresh_token;

    const cookieOptions = {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production"
    };

    try {

        const storedToken = await findRefreshToken(oldRefreshToken);

        // Valida que el refresh token aun sea valido
        if (!storedToken) {
            res.clearCookie("access_token", cookieOptions);
            res.clearCookie("refresh_token", cookieOptions);

            return res.status(401).json({ message: "SESSION_EXPIRED" });
        }

        // Obtiene los datos guardados dentro del refresh token
        const decoded = jwt.verify(oldRefreshToken, REFRESH_SECRET_KEY);

        const user = await findUserById(decoded.id);

        if (!user) {

            res.clearCookie("access_token", cookieOptions);
            res.clearCookie("refresh_token", cookieOptions);

            return res.status(401).json({ message: "INVALID_CREDENTIALS" });
        }

        // Elimina el refresh token antiguo.
        const deleted = await deleteCurrentRefreshToken(oldRefreshToken);

        if (deleted === 0) {

            res.clearCookie("access_token", cookieOptions);
            res.clearCookie("refresh_token", cookieOptions);

            return res.status(401).json({ message: "SESSION_EXPIRED" });
        }

        const payload = {
            id: user.user_id
        };

        const accessToken = jwt.sign(
            payload,
            ACCESS_SECRET_KEY,
            {
                expiresIn: "15m"
            }
        );

        const newRefreshToken = jwt.sign(
            payload,
            REFRESH_SECRET_KEY,
            {
                expiresIn: "7d"
            }
        );

        await createRefreshToken(user.user_id, newRefreshToken);

        res.cookie("access_token", accessToken, {
            ...cookieOptions,
            maxAge: 1000 * 60 * 15
        });

        res.cookie("refresh_token", newRefreshToken, {
            ...cookieOptions,
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        return res.status(200).json({ message: "ACCESS_TOKEN_REFRESHED" });

    } catch (error) {
        // Errores que se pueden obtener de jwt.verify
        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError"
        ) {
            await deleteCurrentRefreshToken(oldRefreshToken);
        
            res.clearCookie("access_token", cookieOptions);
            res.clearCookie("refresh_token", cookieOptions);
        
            return res.status(401).json({
                message: "SESSION_EXPIRED"
            });
        }

        return res.status(500).json({ message: "INTERNAL_SERVER_ERROR" });
    }
}

// Función que maneja el cierre de sesión
async function logOutController(req, res) {

    const cookieOptions = {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production"
    };

    try {
        const refreshToken = req.cookies.refresh_token;

        if (refreshToken) {
            await deleteCurrentRefreshToken(refreshToken);
        }

        // Borra las cookies con los tokens
        res.clearCookie("access_token", cookieOptions);
        res.clearCookie("refresh_token", cookieOptions);

        return res.status(200).json({
            message: "SUCCESSFUL_LOGOUT"
        });

    } catch (error) {
        return res.status(500).json({
            message: "INTERNAL_SERVER_ERROR"
        });
    }
}

module.exports = {
    loginController,
    registerController,
    refreshController,
    logOutController
};