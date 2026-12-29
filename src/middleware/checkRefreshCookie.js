// Función que valida que el usuario tenga refresh token
function checkRefreshCookie(req, res, next) {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) {
        // El usuario no tiene sesión
        return res.status(401).json({ message: "SESSION_EXPIRED" });
    }

    next();
}

module.exports = {
    checkRefreshCookie
}