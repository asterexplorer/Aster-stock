import React from 'react';
import { LayoutDashboard, ShoppingCart, Package, Settings, LogOut } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'pos', icon: ShoppingCart, label: 'Billing / POS' },
        { id: 'products', icon: Package, label: 'Inventory' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <aside className="sidebar glass-panel">
            <div className="brand">
                <div className="brand-logo">A</div>
                <span className="brand-name">Aster Stock</span>
            </div>

            <nav className="nav-menu">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                        {activeTab === item.id && <div className="nav-active-indicator" />}
                    </button>
                ))}
            </nav>

            <button className="nav-item logout-btn">
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </aside>
    );
};

export default Sidebar;
