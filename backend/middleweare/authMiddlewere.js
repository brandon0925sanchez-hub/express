const jwt = require("jsonwebtoken");
const SECRET = "secreto123";

// Función para verificar que el usuario esté logueado
function verificarToken(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ mensaje: "No autorizado" });

    try {
        const decoded = jwt.verify(token, SECRET);
        req.usuario = decoded; // Guarda la info del usuario (id y rol) en la petición
        next(); // Permite continuar a la ruta
    } catch {
        res.status(403).json({ mensaje: "Token inválido" });
    }
}

// Función para verificar que el usuario sea Administrador
function soloAdmin(req, res, next) {
    if (req.usuario.rol !== "admin")
        return res.status(403).json({ mensaje: "Solo admin" });

    next();
}

module.exports = { verificarToken, soloAdmin };