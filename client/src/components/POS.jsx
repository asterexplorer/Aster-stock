import React, { useState, useEffect } from 'react';
import { Search, Plus, Minus, Trash2, CreditCard, ShoppingCart, RefreshCw } from 'lucide-react';
import axios from 'axios';
import './POS.css';

const POS = ({ onCheckout }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Fruits', 'Vegetables', 'Snacks', 'Beverages', 'Dairy'];

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/products');
            setProducts(res.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                );
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const updateQty = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(0, item.qty + delta);
                return { ...item, qty: newQty };
            }
            return item;
        }).filter(item => item.qty > 0));
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const handleProcessClick = () => {
        if (cart.length === 0) return;

        // Prepare bill data but DON'T send to API yet. Pass to App for Payment Page.
        const billData = {
            customerName: "Walk-in Customer",
            cartItems: cart,
            subtotal: subtotal,
            tax: tax,
            total: total
        };

        // Check if onCheckout prop exists (it should if set up correctly in App)
        if (onCheckout) {
            onCheckout(billData);
        } else {
            console.error("onCheckout prop missing in POS");
        }
    };

    const filteredProducts = products.filter(p =>
        (activeCategory === 'All' || p.category === activeCategory) &&
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pos-container">
            {/* Product Section */}
            <div className="product-section">
                <div className="header-bar">
                    <div className="header-title">
                        <h1>Choose Products</h1>
                        <p>Select items to add to the cart</p>
                    </div>
                    <div className="search-bar">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="category-tabs">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="empty-cart">
                        <div className="animate-spin" style={{ display: 'inline-block', marginBottom: '1rem' }}>
                            <RefreshCw size={40} />
                        </div>
                        <p>Loading products...</p>
                    </div>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="product-card" onClick={() => addToCart(product)}>
                                <div className="product-img">{product.emoji}</div>
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.category}</p>
                                    <div className="product-price">${product.price.toFixed(2)}</div>
                                    <div style={{ fontSize: '0.8rem', color: product.stock < 10 ? 'red' : 'gray' }}>
                                        Stock: {product.stock}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Cart Section */}
            <div className="cart-section glass-panel">
                <div className="cart-header">
                    <h2>Current Order</h2>
                    <p>#{Math.floor(Math.random() * 10000)} • Walk-in Customer</p>
                </div>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <ShoppingCart size={48} />
                            <p>Cart is empty</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-info">
                                    <span className="cart-item-title">{item.name}</span>
                                    <span className="cart-item-price">${(item.price * item.qty).toFixed(2)}</span>
                                </div>
                                <div className="qty-controls">
                                    <button className="qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(item.id, -1); }}>
                                        <Minus size={14} />
                                    </button>
                                    <span className="qty-value">{item.qty}</span>
                                    <button className="qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(item.id, 1); }}>
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="total-row">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="total-row">
                        <span>Tax (10%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="total-row final">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    <button
                        className="btn btn-primary checkout-btn"
                        onClick={handleProcessClick}
                        disabled={cart.length === 0}
                    >
                        <CreditCard size={20} />
                        <span>Process Payment</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default POS;
