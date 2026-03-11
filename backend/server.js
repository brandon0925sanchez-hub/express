const express = require("express"); // [cite: 25]
const cors = require("cors");       // [cite: 26]
const authRoutes = require("./routes/auth"); // [cite: 27]

const app = express(); // [cite: 28]
app.use(cors());       // [cite: 29]
app.use(express.json()); // [cite: 30]

app.use("/api", authRoutes); // [cite: 31]

app.listen(3001, () => console.log("Servidor en 3001")); // [cite: 32]