const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/stats', (req, res) => {
    try {
        // 1. Total Sales
        const salesResult = db.prepare('SELECT SUM(total) as total FROM bills').get();
        const totalSales = salesResult.total || 0;

        // 2. Total Orders
        const ordersResult = db.prepare('SELECT COUNT(*) as count FROM bills').get();
        const totalOrders = ordersResult.count || 0;

        // 3. Product Count
        const productsResult = db.prepare('SELECT COUNT(*) as count FROM products').get();
        const totalProducts = productsResult.count || 0;

        // 4. Low Stock
        const lowStockResult = db.prepare('SELECT COUNT(*) as count FROM products WHERE stock < 20').get();
        const lowStockCount = lowStockResult.count || 0;

        // 5. Recent Transactions
        const recentTransactions = db.prepare('SELECT id, customerName, total, createdAt FROM bills ORDER BY createdAt DESC LIMIT 5').all();

        // 6. Sales Chart Data (Last 7 days filled)
        const rawDailySales = db.prepare(`
      SELECT strftime('%m-%d', createdAt) as date, SUM(total) as sales 
      FROM bills 
      WHERE createdAt >= datetime('now', '-7 days')
      GROUP BY strftime('%Y-%m-%d', createdAt) 
      ORDER BY createdAt ASC
    `).all();

        // Fill missing days
        const dailySales = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dayStr = `${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;

            const found = rawDailySales.find(r => r.date === dayStr);
            dailySales.push({
                date: dayStr,
                sales: found ? found.sales : 0
            });
        }

        res.json({
            totalSales,
            totalOrders,
            totalProducts,
            lowStockCount,
            recentTransactions,
            dailySales
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
