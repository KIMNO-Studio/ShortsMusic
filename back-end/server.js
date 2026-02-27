const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const messages = [
    "Node tá funfando 0",
    "Node tá funfando 1",
    "Node tá funfando 2",
    "Node tá funfando 3",
    "Node tá funfando 4",
    "Node tá funfando 5",
    "Node tá funfando 6",
    "Node tá funfando 7",
    "Node tá funfando 8",
    "Node tá funfando 9",
];

app.get("/api/hello", (req, res) => {
  const randomIndex = Math.floor(Math.random() * messages.length);
  const randomMessage = messages[randomIndex];

  res.json({ message: randomMessage });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});