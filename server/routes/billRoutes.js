const express = require('express');
const router = express.Router();
const db = require('../db');

// Create new bill
router.post('/', (req, res) => {
    try {
        const { customerName, cartItems, subtotal, tax, total, paymentMethod } = req.body;

        // Store items as JSON string for simplicity in SQLite since JSON type is supported but strings are easier in this rapid setup
        const itemsJson = JSON.stringify(cartItems);

        const stmt = db.prepare(`
      INSERT INTO bills (customerName, subtotal, tax, total, paymentMethod, items)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

        const info = stmt.run(customerName, subtotal, tax, total, paymentMethod, itemsJson);

        // Update stock
        const updateStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?');
        for (const item of cartItems) {
            updateStock.run(item.qty, item.id); // productId matches id in products table
        }

        res.status(201).json({ id: info.lastInsertRowid, message: 'Bill created successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all bills
router.get('/', (req, res) => {
    try {
        const bills = db.prepare('SELECT * FROM bills ORDER BY createdAt DESC').all();
        // Parse items JSON
        const parsedBills = bills.map(bill => ({
            ...bill,
            items: JSON.parse(bill.items)
        }));
        res.json(parsedBills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
