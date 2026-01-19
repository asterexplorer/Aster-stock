import React, { useEffect, useState } from 'react';
import { DollarSign, ShoppingBag, Package, AlertTriangle, TrendingUp, ArrowUpRight, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        totalProducts: 0,
        lowStockCount: 0,
        recentTransactions: [],
        dailySales: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
        // Auto-refresh every 30 seconds for live feel
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/dashboard/stats');
            setStats(res.data);
        } catch (error) {
            console.error("Error fetching stats:", error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, icon: Icon, color, trend }) => (
        <div className="stat-card glass-panel">
            <div className="stat-header">
                <div className="stat-icon-wrapper" style={{ background: `linear-gradient(135deg, ${color}20, ${color}10)`, color: color, boxShadow: `0 4px 12px ${color}15` }}>
                    <Icon size={24} />
                </div>
                {trend && (
                    <div className="stat-trend" style={{ color: '#10b981', background: '#10b98115' }}>
                        <ArrowUpRight size={14} />
                        {trend}
                    </div>
                )}
            </div>
            <div>
                <span className="stat-label">{title}</span>
                <div className="stat-value">{loading ? '...' : value}</div>
            </div>
        </div>
    );

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="custom-tooltip glass-panel" style={{ padding: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <p className="tooltip-date" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{label}</p>
                    <p className="tooltip-value" style={{ color: '#6366f1', fontWeight: 'bold', fontSize: '1.1rem' }}>
                        ${payload[0].value.toFixed(2)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="dashboard-container">
            <div className="db-header">
                <div>
                    <h1>Dashboard Overview</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Real-time Store Performance</p>
                </div>
                <div className="db-actions">
                    <button className="btn glass-panel" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', color: 'var(--text-secondary)' }}>
                        <Calendar size={16} style={{ marginRight: '0.5rem' }} />
                        Last 7 Days
                    </button>
                </div>
            </div>

            <div className="stat-grid">
                <StatCard
                    title="Total Sales"
                    value={`$${stats.totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    icon={DollarSign}
                    color="#10b981"
                    trend="12.5%"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    color="#6366f1"
                    trend="4.2%"
                />
                <StatCard
                    title="Total Products"
                    value={stats.totalProducts}
                    icon={Package}
                    color="#3b82f6"
                />
                <StatCard
                    title="Low Stock Alerts"
                    value={stats.lowStockCount}
                    icon={AlertTriangle}
                    color="#f59e0b"
                />
            </div>

            <div className="charts-grid">
                <div className="chart-card glass-panel section-glow">
                    <div className="chart-header">
                        <div>
                            <h3>Revenue Growth</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily sales performance</p>
                        </div>
                    </div>
                    <div style={{ flex: 1, minHeight: '300px', marginLeft: '-10px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.dailySales}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    stroke="#64748b"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={10}
                                />
                                <YAxis
                                    stroke="#64748b"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(99, 102, 241, 0.2)', strokeWidth: 2 }} />
                                <Area
                                    type="monotone"
                                    dataKey="sales"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorSales)"
                                    animationDuration={1500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-card glass-panel" style={{ overflow: 'hidden' }}>
                    <div className="chart-header">
                        <h3>Recent Transactions</h3>
                    </div>
                    <div className="recent-trans-list">
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Loading...</div>
                        ) : stats.recentTransactions.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                                No recent transactions
                            </div>
                        ) : (
                            stats.recentTransactions.map((t, i) => (
                                <div key={t.id} className="trans-item" style={{ animationDelay: `${i * 100}ms` }}>
                                    <div className="trans-icon-sm">
                                        <ShoppingBag size={16} />
                                    </div>
                                    <div className="trans-info">
                                        <h4>{t.customerName || 'Customer'}</h4>
                                        <p style={{ fontSize: '0.75rem' }}>{new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                    </div>
                                    <div className="trans-amount">+${t.total.toFixed(2)}</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
