require("dotenv").config();
const mongoose = require("mongoose");
const Prato = require("./models/Prato");

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("MongoDB conectado — inserindo dados de exemplo...");

    await Prato.deleteMany({});

    const itens = [
      {
        nome: "Spaghetti alla Carbonara",
        descricao: "Pecorino romano, ovos e pancetta.",
        preco: 46.9,
      },
      {
        nome: "Risotto ai Funghi",
        descricao: "Risoto cremoso com cogumelos.",
        preco: 59.9,
      },
      {
        nome: "Tiramisù Classico",
        descricao: "Camadas de mascarpone e café.",
        preco: 29.9,
      },
      {
        nome: "Gnocchi al Pesto",
        descricao: "Nhoque artesanal com molho pesto.",
        preco: 42.9,
      },
    ];

    await Prato.insertMany(itens);
    console.log("Dados inseridos com sucesso.");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
