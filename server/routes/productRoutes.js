const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all products
router.get('/', (req, res) => {
    try {
        const products = db.prepare('SELECT * FROM products').all();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a product
router.post('/', (req, res) => {
    try {
        const { name, category, price, stock, emoji } = req.body;
        const stmt = db.prepare('INSERT INTO products (name, category, price, stock, emoji) VALUES (?, ?, ?, ?, ?)');
        const info = stmt.run(name, category, price, stock, emoji);
        res.status(201).json({ id: info.lastInsertRowid, ...req.body });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Seed default products
router.post('/seed', (req, res) => {
    try {
        const sampleProducts = [
            { name: 'Fresh Apple', price: 1.99, category: 'Fruits', emoji: '🍎', stock: 100 },
            { name: 'Banana', price: 0.50, category: 'Fruits', emoji: '🍌', stock: 150 },
            { name: 'Broccoli', price: 2.49, category: 'Vegetables', emoji: '🥦', stock: 50 },
            { name: 'Potato Chips', price: 3.99, category: 'Snacks', emoji: '🥔', stock: 200 },
            { name: 'Orange Juice', price: 4.50, category: 'Beverages', emoji: '🍊', stock: 80 },
            { name: 'Milk', price: 2.99, category: 'Dairy', emoji: '🥛', stock: 60 },
            { name: 'Cookie', price: 1.50, category: 'Snacks', emoji: '🍪', stock: 300 },
            { name: 'Carrot', price: 0.80, category: 'Vegetables', emoji: '🥕', stock: 120 },
            { name: 'Coffee', price: 5.99, category: 'Beverages', emoji: '☕', stock: 40 },
        ];

        // Clear existing
        db.prepare('DELETE FROM products').run();

        const insert = db.prepare('INSERT INTO products (name, category, price, stock, emoji) VALUES (?, ?, ?, ?, ?)');

        const transaction = db.transaction((products) => {
            for (const product of products) insert.run(product.name, product.category, product.price, product.stock, product.emoji);
        });

        transaction(sampleProducts);

        res.json({ message: 'Seeded successfully', count: sampleProducts.length });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
