const mongoose = require('mongoose');

const billSchema = mongoose.Schema({
    customerName: { type: String, default: 'Walk-in Customer' },
    items: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            name: { type: String, required: true },
            price: { type: Number, required: true }, // Snapshotted price
            qty: { type: Number, required: true },
        }
    ],
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    total: { type: Number, required: true },
    paymentMethod: { type: String, default: 'Cash' },
}, {
    timestamps: true,
});

const Bill = mongoose.model('Bill', billSchema);

module.exports = Bill;
