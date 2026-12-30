// Importar librería cron
const cron = require("node-cron");
const { deleteExpiredRefreshTokens } = require("../service/refreshTokenService");

// Cron se ejecuta cada hora
cron.schedule("0 * * * *", async () => {
    try {
        await deleteExpiredRefreshTokens();
    } catch (error) {
        console.error("Error limpiando refresh tokens:", error);
    }
});