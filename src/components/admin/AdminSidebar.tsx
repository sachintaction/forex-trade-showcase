
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  Settings,
  ChevronRight,
  LogOut
} from 'lucide-react';

interface AdminSidebarProps {
  currentView: 'dashboard' | 'clients' | 'transactions' | 'settings';
  onViewChange: (view: 'dashboard' | 'clients' | 'transactions' | 'settings') => void;
}

const AdminSidebar = ({ currentView, onViewChange }: AdminSidebarProps) => {
  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: LayoutDashboard,
      onClick: () => onViewChange('dashboard')
    },
    { 
      id: 'clients', 
      label: 'Clients', 
      icon: Users,
      onClick: () => onViewChange('clients')
    },
    { 
      id: 'transactions', 
      label: 'Transactions', 
      icon: CreditCard,
      onClick: () => onViewChange('transactions')
    },
    { 
      id: 'settings', 
      label: 'Settings', 
      icon: Settings,
      onClick: () => onViewChange('settings')
    }
  ];

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <Link to="/" className="flex items-center">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">ForexCRM</span>
        </Link>
        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Admin Terminal</div>
      </div>
      
      <nav className="mt-6 flex-1">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id} className="mb-1 px-3">
              <button
                onClick={item.onClick}
                className={`flex items-center w-full py-3 px-4 rounded-lg text-left transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/30'
                }`}
              >
                <item.icon size={20} />
                <span className="ml-3">{item.label}</span>
                {currentView === item.id && <ChevronRight className="ml-auto h-5 w-5" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button className="flex items-center w-full py-2 px-4 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
          <LogOut size={18} />
          <span className="ml-3">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
