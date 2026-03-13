const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Cria/abre o banco de dados na raiz do projeto
const db = new sqlite3.Database(path.join(__dirname, "oficina.db"), (err) => {
  if (err) {
    console.error("Erro ao abrir o banco:", err.message);
  } else {
    console.log("Banco de dados conectado com sucesso!");
  }
});

// Criação das tabelas
db.serialize(() => {
  // Usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL
    )
  `);

  // Carros
  db.run(`
    CREATE TABLE IF NOT EXISTS carros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      modelo TEXT NOT NULL,
      ano INTEGER NOT NULL,
      placa TEXT UNIQUE NOT NULL,
      usuario_id INTEGER NOT NULL,
      FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
    )
  `);

  // Serviços
  db.run(`
    CREATE TABLE IF NOT EXISTS servicos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL,
      preco REAL NOT NULL,
      carro_id INTEGER NOT NULL,
      FOREIGN KEY(carro_id) REFERENCES carros(id)
    )
  `);
});

module.exports = db;