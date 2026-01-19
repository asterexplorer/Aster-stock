const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
// DB is initialized when required by routes, or we can req here
require('./db');

const productRoutes = require('./routes/productRoutes');
const billRoutes = require('./routes/billRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

app.get('/', (req, res) => {
    res.send('Aster Stock API is running (SQLite Mode)...');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
