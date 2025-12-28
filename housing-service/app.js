const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    service: "Housing Service",
    status: "running"
  });
});

/* Exemplo de rotas */
//ver todas as casas nao percisa de autenticação


app.get("/housing", (req, res) => {
  res.json([]);
});

app.post("/housing", (req, res) => {
  res.status(201).json({ message: "Housing created" });
});

app.listen(3002, () => {
  console.log("Housing Service running on port 3002");
});
