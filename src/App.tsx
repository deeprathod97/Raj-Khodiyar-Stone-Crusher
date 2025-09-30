import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BillForm from './components/BillForm';
import CustomerManagement from './components/CustomerManagement';
import CustomerReport from './components/CustomerReport';
import { getAllBills } from './utils/storage';
import { Bill } from './types';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import OfflineIndicator from './components/OfflineIndicator';

type CurrentView = 'dashboard' | 'new-bill' | 'edit-bill' | 'customers' | 'customer-report';

function App() {
  const [currentView, setCurrentView] = useState<CurrentView>('dashboard');
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [bills] = useState<Bill[]>(() => getAllBills());

  const handleNewBill = () => {
    setEditingBill(null);
    setCurrentView('new-bill');
  };

  const handleEditBill = (bill: Bill) => {
    setEditingBill(bill);
    setCurrentView('edit-bill');
  };

  const handleBillSaved = () => {
    setCurrentView('dashboard');
    setEditingBill(null);
  };

  const handleCancelEdit = () => {
    setCurrentView('dashboard');
    setEditingBill(null);
  };

  const handleCustomerManagement = () => {
    setCurrentView('customers');
  };

  const handleCustomerReport = () => {
    setCurrentView('customer-report');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'dashboard' && (
          <Dashboard 
            onNewBill={handleNewBill}
            onEditBill={handleEditBill}
            onCustomerManagement={handleCustomerManagement}
            onCustomerReport={handleCustomerReport}
          />
        )}
        
        {currentView === 'customers' && (
          <CustomerManagement onBack={handleBackToDashboard} />
        )}
        
        {currentView === 'customer-report' && (
          <CustomerReport bills={bills} onBack={handleBackToDashboard} />
        )}
        
        {(currentView === 'new-bill' || currentView === 'edit-bill') && (
          <BillForm
            editBill={editingBill}
            onSave={handleBillSaved}
            onCancel={handleCancelEdit}
          />
        )}
      </main>
      
      {/* PWA Components */}
      <PWAInstallPrompt />
      <OfflineIndicator />
    </div>
  );
}

export default App;