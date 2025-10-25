// routes/items.js

const express = require('express');
const router = express.Router();
const db = require('../models/db');
const authenticateToken = require('../middlewares/auth');

/**
 * @swagger
 * tags:
 *   name: Items
 *   description: API para gerenciar itens
 */

// Aplica o middleware de autenticação a todas as rotas abaixo
router.use(authenticateToken);

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Retorna uma lista de itens do usuário autenticado
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de itens
 */
router.get('/', (req, res) => {
    try {
        const stmt = db.prepare('SELECT id, name FROM items WHERE user_id = ?');
        const rows = stmt.all(req.user.id);
        res.json(rows);
    } catch (err) {
        console.error('Erro ao consultar itens:', err.message);
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /items/{id}:
 *   get:
 *     summary: Retorna um item pelo ID, se pertence ao usuário autenticado
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 */
router.get('/:id', (req, res) => {
    try {
        const stmt = db.prepare('SELECT id, name FROM items WHERE id = ? AND user_id = ?');
        const row = stmt.get(req.params.id, req.user.id);
        if (row) {
            res.json(row);
        } else {
            res.status(404).json({ message: 'Item não encontrado ou não pertence ao usuário' });
        }
    } catch (err) {
        console.error('Erro ao consultar item:', err.message);
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /items:
 *   post:
 *     summary: Cria um novo item para o usuário autenticado
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 */
router.post('/', (req, res) => {
    const name = req.body.name;
    if (!name) {
        res.status(400).json({ error: 'O campo "name" é obrigatório' });
        return;
    }

    try {
        const stmt = db.prepare('INSERT INTO items (name, user_id) VALUES (?, ?)');
        const info = stmt.run(name, req.user.id);
        res.status(201).json({ id: info.lastInsertRowid, name });
    } catch (err) {
        console.error('Erro ao inserir item:', err.message);
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /items/{id}:
 *   put:
 *     summary: Atualiza um item existente do usuário autenticado
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', (req, res) => {
    const name = req.body.name;
    if (!name) {
        res.status(400).json({ error: 'O campo "name" é obrigatório' });
        return;
    }

    try {
        const stmt = db.prepare('UPDATE items SET name = ? WHERE id = ? AND user_id = ?');
        const info = stmt.run(name, req.params.id, req.user.id);
        if (info.changes === 0) {
            res.status(404).json({ message: 'Item não encontrado ou não pertence ao usuário' });
        } else {
            res.json({ id: Number(req.params.id), name });
        }
    } catch (err) {
        console.error('Erro ao atualizar item:', err.message);
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /items/{id}:
 *   delete:
 *     summary: Remove um item do usuário autenticado
 *     tags: [Items]
 *     security:
 *       - bearerAuth: []
 */
router.delete('/:id', (req, res) => {
    try {
        const stmt = db.prepare('DELETE FROM items WHERE id = ? AND user_id = ?');
        const info = stmt.run(req.params.id, req.user.id);
        if (info.changes === 0) {
            res.status(404).json({ message: 'Item não encontrado ou não pertence ao usuário' });
        } else {
            res.json({ message: 'Item removido com sucesso' });
        }
    } catch (err) {
        console.error('Erro ao deletar item:', err.message);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
