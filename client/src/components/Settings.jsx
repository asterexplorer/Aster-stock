import React from 'react';
import { Save } from 'lucide-react';
import './Settings.css';

const Settings = () => {
    return (
        <div className="settings-container">
            <div className="db-header">
                <h1>Settings</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Configure your store preferences</p>
            </div>

            <div className="settings-section">
                <h2>General Information</h2>
                <div className="form-group">
                    <label>Store Name</label>
                    <input type="text" className="form-input" defaultValue="Aster Stock" />
                </div>
                <div className="form-group">
                    <label>Currency Symbol</label>
                    <input type="text" className="form-input" defaultValue="$" />
                </div>
                <div className="form-group">
                    <label>Tax Rate (%)</label>
                    <input type="number" className="form-input" defaultValue="10" />
                </div>
            </div>

            <div className="settings-section">
                <h2>Appearance</h2>
                <div className="toggle-switch">
                    <input type="checkbox" className="toggle-input" defaultChecked />
                    <span>Dark Mode</span>
                </div>
                <div className="toggle-switch">
                    <input type="checkbox" className="toggle-input" defaultChecked />
                    <span>Enable Glassmorphism Effects</span>
                </div>
            </div>

            <div className="settings-section">
                <h2>Data Management</h2>
                <button className="btn btn-primary">
                    <Save size={18} />
                    <span>Save Changes</span>
                </button>
            </div>
        </div>
    );
};

export default Settings;
