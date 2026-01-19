import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Banknote, QrCode, Smartphone, CheckCircle } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import axios from 'axios';
import './Payment.css';

const Payment = ({ bill, onBack, onComplete }) => {
    // Default to UPI so the QR code shows immediately
    const [method, setMethod] = useState('UPI');
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);

    if (!bill) return <div className="payment-container"><p style={{ color: 'white' }}>No bill to process</p></div>;

    const handlePayment = async () => {
        setProcessing(true);
        try {
            const orderData = {
                ...bill,
                paymentMethod: method
            };

            await axios.post('http://localhost:5000/api/bills', orderData);

            setSuccess(true);
            setTimeout(() => {
                onComplete();
            }, 2000);
        } catch (error) {
            console.error('Payment error:', error);
            alert('Payment failed. Please try again.');
            setProcessing(false);
        }
    };

    const methods = [
        { id: 'UPI', icon: QrCode, label: 'UPI / QR Code' },
        { id: 'Cash', icon: Banknote, label: 'Cash' },
        { id: 'Card', icon: CreditCard, label: 'Credit/Debit Card' },
        { id: 'Digital', icon: Smartphone, label: 'Digital Wallet' },
    ];

    // Mock Payment URL or UPI String
    const qrValue = `upi://pay?pa=asterstock@upi&pn=AsterStock&am=${bill.total.toFixed(2)}&cu=USD`;

    if (success) {
        return (
            <div className="payment-container">
                <div style={{ textAlign: 'center', color: 'white' }}>
                    <div style={{
                        width: '80px', height: '80px', background: '#10b981',
                        borderRadius: '50%', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', margin: '0 auto 1.5rem auto',
                        boxShadow: '0 0 30px rgba(16,185,129,0.5)'
                    }}>
                        <CheckCircle size={40} color="white" />
                    </div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Payment Successful!</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Printing receipt...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-container">
            <div style={{ width: '100%', maxWidth: '1000px' }}>
                <button className="back-btn" onClick={onBack}>
                    <ArrowLeft size={20} />
                    Back to POS
                </button>

                <div className="payment-wrapper">
                    <div className="payment-methods">
                        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Select Payment Method</h2>
                        <div className="method-grid">
                            {methods.map(m => (
                                <div
                                    key={m.id}
                                    className={`method-card ${method === m.id ? 'active' : ''}`}
                                    onClick={() => setMethod(m.id)}
                                >
                                    <m.icon size={32} color={method === m.id ? '#6366f1' : '#94a3b8'} />
                                    <span>{m.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Dynamic Content Based on Method */}
                        {method === 'UPI' && (
                            <div className="qr-section">
                                <div className="qr-wrapper">
                                    <QRCodeCanvas
                                        value={qrValue}
                                        size={160}
                                        bgColor={"#ffffff"}
                                        fgColor={"#000000"}
                                        level={"H"}
                                    />
                                </div>
                                <div className="qr-info">
                                    <p>Scan to pay <strong>${bill.total.toFixed(2)}</strong></p>
                                    <span>Supported Apps: GPay, Paytm, PhonePe</span>
                                </div>
                            </div>
                        )}

                        <button
                            className="pay-btn-large"
                            onClick={handlePayment}
                            disabled={processing}
                        >
                            {processing ? 'Processing...' : `Confirm Payment`}
                        </button>
                    </div>

                    <div className="bill-preview">
                        <div className="receipt-header">
                            <h2>Aster Stock</h2>
                            <p>123 Grocery Lane, Market City</p>
                            <p>+1 234 567 890</p>
                        </div>

                        <div className="receipt-items">
                            {bill.cartItems.map((item, idx) => (
                                <div key={idx} className="receipt-row">
                                    <span>{item.name} x{item.qty}</span>
                                    <span>${(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="receipt-total">
                            <div className="row">
                                <span>Subtotal</span>
                                <span>${bill.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="row">
                                <span>Tax (10%)</span>
                                <span>${bill.tax.toFixed(2)}</span>
                            </div>
                            <div className="row final">
                                <span>Total</span>
                                <span>${bill.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
