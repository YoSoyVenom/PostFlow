// Importar manejo de errores con zod
const { ZodError } = require("zod");

// Función que valida que los datos de usuario sean correctos
const validateMiddleware = (schema) => (req, res, next) => {

    try {
        // Llamado al schema de Zod
        schema.parse({
            body: req.body
        });

        next();
    } catch (error) {
        // Valida que el error sea por el esquema Zod
        if (error instanceof ZodError) {
            const errorMessages = error.issues.map((err) => {
                return {
                    field: err.path.at(-1),
                    message: err.message
                }
            });
            
            return res.status(400).json({
                status: "fail",
                errors: errorMessages
            });
        }

        return res.status(500).json({ message: "Error interno del servidor" })
    }
}

module.exports = {
    validateMiddleware
}
