const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const db = require("./database");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos da pasta "public"
app.use(express.static(path.join(__dirname, "public")));

// Rota inicial (opcional, já que o index.html será servido automaticamente)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Cadastro de usuário
app.post("/usuarios", (req, res) => {
  const { nome, email, senha } = req.body;
  const senhaHash = bcrypt.hashSync(senha, 8);

  db.run("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
    [nome, email, senhaHash],
    function(err) {
      if (err) return res.status(400).json({ erro: err.message });
      res.json({ id: this.lastID, nome, email });
    });
});

// Listar usuários
app.get("/usuarios", (req, res) => {
  db.all("SELECT id, nome, email FROM usuarios", [], (err, rows) => {
    if (err) return res.status(400).json({ erro: err.message });
    res.json(rows);
  });
});

// Cadastro de carro
app.post("/carros", (req, res) => {
  const { modelo, ano, placa, usuario_id } = req.body;

  db.run("INSERT INTO carros (modelo, ano, placa, usuario_id) VALUES (?, ?, ?, ?)",
    [modelo, ano, placa, usuario_id],
    function(err) {
      if (err) return res.status(400).json({ erro: err.message });
      res.json({ id: this.lastID, modelo, ano, placa, usuario_id });
    });
});

// Listar carros
app.get("/carros", (req, res) => {
  db.all("SELECT * FROM carros", [], (err, rows) => {
    if (err) return res.status(400).json({ erro: err.message });
    res.json(rows);
  });
});

// Cadastro de serviço
app.post("/servicos", (req, res) => {
  const { descricao, preco, carro_id } = req.body;

  db.run("INSERT INTO servicos (descricao, preco, carro_id) VALUES (?, ?, ?)",
    [descricao, preco, carro_id],
    function(err) {
      if (err) return res.status(400).json({ erro: err.message });
      res.json({ id: this.lastID, descricao, preco, carro_id });
    });
});

// Listar serviços
app.get("/servicos", (req, res) => {
  db.all("SELECT * FROM servicos", [], (err, rows) => {
    if (err) return res.status(400).json({ erro: err.message });
    res.json(rows);
  });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));