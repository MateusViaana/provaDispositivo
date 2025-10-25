// models/db.js

const Database = require('better-sqlite3');

let db;

try {
    db = new Database('./banco_de_dados.sqlite');
    console.log('Conectado ao banco de dados SQLite.');

    // Habilita chaves estrangeiras
    db.pragma('foreign_keys = ON');

    // Cria tabela users
    db.prepare(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        )
    `).run();

    // Cria tabela items
    db.prepare(`
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            user_id INTEGER NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    `).run();

    console.log('Tabelas prontas para uso.');
} catch (err) {
    console.error('Erro ao inicializar o banco de dados:', err.message);
}

module.exports = db;
