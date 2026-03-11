const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

const SECRET = "secreto123";

// REGISTRO
router.post("/register", async (req, res) => {
    const { nombre, email, password, rol } = req.body;

    const hash = await bcrypt.hash(password, 10);

    db.query(
        "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
        [nombre, email, hash, rol],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Usuario registrado" });
        }
    );
});

// LOGIN
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email],
        async (err, results) => {
            if (results.length === 0)
                return res.status(401).json({ mensaje: "No existe usuario" });

            const user = results[0];
            const valido = await bcrypt.compare(password, user.password);

            if (!valido)
                return res.status(401).json({ mensaje: "Contraseña incorrecta" });

            const token = jwt.sign(
                { id: user.id, rol: user.rol },
                SECRET,
                { expiresIn: "2h" }
            );

            res.json({ token, rol: user.rol });
        }
    );
});

module.exports = router;