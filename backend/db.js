const mysql = require("mysql2"); // [cite: 16]

const db = mysql.createConnection({
    host: "localhost", // [cite: 18]
    user: "root",      // [cite: 19]
    password: "",      // [cite: 20]
    database: "sistema_roles" // [cite: 21]
});

module.exports = db; // [cite: 23]