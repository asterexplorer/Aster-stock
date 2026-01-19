import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Filter, Download, Package } from 'lucide-react';
import axios from 'axios';
import './ProductList.css';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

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

    const getStockStatus = (stock) => {
        if (stock === 0) return { label: 'Out of Stock', dotClass: 'dot-red' };
        if (stock < 20) return { label: 'Low Stock', dotClass: 'dot-yellow' };
        return { label: 'In Stock', dotClass: 'dot-green' };
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="product-list-container">
            <div className="pl-header">
                <div>
                    <h1>Inventory Dashboard</h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        Manage your products and stock levels
                    </p>
                </div>
                <div className="pl-header-actions">
                    <button className="btn btn-primary">
                        <Plus size={18} />
                        <span>Add Product</span>
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div className="search-wrapper">
                    <Search size={18} />
                    <input
                        className="search-field"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-secondary)' }}>
                        <Filter size={18} />
                        Filter
                    </button>
                    <button className="btn glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-secondary)' }}>
                        <Download size={18} />
                        Export
                    </button>
                </div>
            </div>

            <div className="pl-grid-wrapper">
                {loading ? (
                    <div className="empty-cart">
                        <div className="animate-spin" style={{ display: 'inline-block', marginBottom: '1rem' }}>
                            <div style={{
                                width: '40px', height: '40px',
                                border: '4px solid rgba(255,255,255,0.1)',
                                borderTopColor: 'var(--accent-primary)',
                                borderRadius: '50%'
                            }} />
                        </div>
                        <p>Loading inventory...</p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="empty-cart">
                        <Package size={48} />
                        <p>No products found matching your search.</p>
                    </div>
                ) : (
                    <div className="pl-grid">
                        {filteredProducts.map((product) => {
                            const status = getStockStatus(product.stock);
                            return (
                                <div key={product.id || product._id} className="pl-card">
                                    <div className="pl-card-header">
                                        <div className="pl-card-emoji">{product.emoji}</div>
                                        <div className="pl-card-price">
                                            ${product.price.toFixed(2)}
                                            <small>per unit</small>
                                        </div>
                                    </div>

                                    <div className="pl-card-info">
                                        <span className="pl-card-category">{product.category}</span>
                                        <h3>{product.name}</h3>
                                    </div>

                                    <div className="pl-card-footer">
                                        <div className="stock-indicator">
                                            <div className={`stock-dot ${status.dotClass}`} />
                                            <span>{product.stock} units</span>
                                        </div>
                                        <div className="pl-card-actions">
                                            <button className="action-btn" title="Edit">
                                                <Edit2 size={18} />
                                            </button>
                                            <button className="action-btn delete" title="Delete">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
