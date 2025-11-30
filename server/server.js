require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const Prato = require("./models/Prato");

const app = express();
app.use(cors());
app.use(express.json());

// Servir frontend
app.use(express.static(path.join(__dirname, "..", "public")));

// Conexão MongoDB (Mongoose 9)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado com sucesso!"))
  .catch((err) => {
    console.error("Erro ao conectar:", err.message || err);
    process.exit(1);
  });

// Rotas
app.get("/api/pratos", async (req, res) => {
  try {
    const pratos = await Prato.find().sort({ nome: 1 });
    res.json(pratos);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar pratos" });
  }
});

app.post("/api/pratos", async (req, res) => {
  try {
    const novo = await Prato.create(req.body);
    res.status(201).json(novo);
  } catch (err) {
    res
      .status(400)
      .json({ error: "Erro ao criar prato", details: err.message });
  }
});

// Healthcheck
app.get("/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
