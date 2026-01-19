import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import POS from './components/POS';
import ProductList from './components/ProductList';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import Payment from './components/Payment';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentBill, setCurrentBill] = useState(null);

  const handleCheckoutStart = (billData) => {
    setCurrentBill(billData);
    setActiveTab('payment');
  };

  const handlePaymentComplete = () => {
    setCurrentBill(null);
    setActiveTab('pos');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POS onCheckout={handleCheckoutStart} />;
      case 'payment':
        return (
          <Payment
            bill={currentBill}
            onBack={() => setActiveTab('pos')}
            onComplete={handlePaymentComplete}
          />
        );
      case 'products':
        return <ProductList />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Sidebar activeTab={activeTab === 'payment' ? 'pos' : activeTab} setActiveTab={setActiveTab} />
      <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {renderContent()}
      </main>
    </>
  );
}

export default App;
