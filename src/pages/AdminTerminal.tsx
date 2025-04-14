
import { useState } from 'react';
import { Toaster } from 'sonner';
import AdminHeader from '../components/admin/AdminHeader';
import AdminSidebar from '../components/admin/AdminSidebar';
import ClientsTable from '../components/admin/ClientsTable';
import ClientDetails from '../components/admin/ClientDetails';
import AdminDashboard from '../components/admin/AdminDashboard';

type AdminView = 'dashboard' | 'clients' | 'transactions' | 'settings';

const AdminTerminal = () => {
  const [currentView, setCurrentView] = useState<AdminView>('dashboard');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const handleViewChange = (view: AdminView) => {
    setCurrentView(view);
    setSelectedClientId(null);
  };

  const handleClientSelect = (clientId: string) => {
    setSelectedClientId(clientId);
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
          
          {currentView === 'transactions' && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-6">Transactions</h2>
              <p className="text-gray-500 dark:text-gray-400">Transaction management coming soon...</p>
            </div>
          )}
          
          {currentView === 'settings' && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold mb-6">Admin Settings</h2>
              <p className="text-gray-500 dark:text-gray-400">Settings management coming soon...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminTerminal;
