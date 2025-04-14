
import { useState } from 'react';
import { Toaster } from 'sonner';
import AdminHeader from '../components/admin/AdminHeader';
import AdminSidebar from '../components/admin/AdminSidebar';
import ClientsTable from '../components/admin/ClientsTable';
import ClientDetails from '../components/admin/ClientDetails';
import AdminDashboard from '../components/admin/AdminDashboard';
import TransactionsPage from '../components/admin/TransactionsPage';
import AdminSettingsPage from '../components/admin/AdminSettingsPage';
import BrokerManagementPage from '../components/admin/BrokerManagementPage';
import BrokerDetails from '../components/admin/BrokerDetails';

type AdminView = 'dashboard' | 'clients' | 'transactions' | 'settings' | 'brokers';

const AdminTerminal = () => {
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [selectedBrokerId, setSelectedBrokerId] = useState<string | null>(null);

  const handleViewChange = (view: AdminView) => {
    setCurrentView(view);
    setSelectedClientId(null);
    setSelectedBrokerId(null);
  };

  const handleClientSelect = (clientId: string) => {
    setSelectedClientId(clientId);
  };

  const handleBrokerSelect = (brokerId: string) => {
    setSelectedBrokerId(brokerId);
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Toaster position="top-right" />
      
      {/* Admin Sidebar */}
      <AdminSidebar currentView={currentView} onViewChange={handleViewChange} />
      
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Admin Header */}
        <AdminHeader />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {currentView === 'dashboard' && <AdminDashboard />}
          
          {currentView === 'clients' && !selectedClientId && (
            <ClientsTable onClientSelect={handleClientSelect} />
          )}
          
          {currentView === 'clients' && selectedClientId && (
            <ClientDetails 
              clientId={selectedClientId} 
              onBack={() => setSelectedClientId(null)}
            />
          )}
          
          {currentView === 'brokers' && !selectedBrokerId && (
            <BrokerManagementPage onBrokerSelect={handleBrokerSelect} />
          )}
          
          {currentView === 'brokers' && selectedBrokerId && (
            <BrokerDetails 
              brokerId={selectedBrokerId} 
              onBack={() => setSelectedBrokerId(null)}
            />
          )}
          
          {currentView === 'transactions' && <TransactionsPage />}
          
          {currentView === 'settings' && <AdminSettingsPage />}
        </main>
      </div>
    </div>
  );
};

export default AdminTerminal;
