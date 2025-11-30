const mongoose = require("mongoose");

const PratoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  descricao: { type: String, default: "" },
  preco: { type: Number, required: true },
  categoria: { type: String, default: "Principal" },
  imagem: { type: String, default: "" },
});

module.exports = mongoose.model("Prato", PratoSchema);
