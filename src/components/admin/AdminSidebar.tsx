
import { Link } from 'react-router-dom';
import { 
  BarChart, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut,
  Building,
} from 'lucide-react';

type AdminView = 'dashboard' | 'clients' | 'transactions' | 'settings' | 'brokers';

interface AdminSidebarProps {
  currentView: AdminView;
  onViewChange: (view: AdminView) => void;
}

const AdminSidebar = ({ currentView, onViewChange }: AdminSidebarProps) => {
  const navigationItems = [
    { name: 'Dashboard', view: 'dashboard' as AdminView, icon: BarChart },
    { name: 'Clients', view: 'clients' as AdminView, icon: Users },
    { name: 'Brokers', view: 'brokers' as AdminView, icon: Building },
    { name: 'Transactions', view: 'transactions' as AdminView, icon: CreditCard },
    { name: 'Settings', view: 'settings' as AdminView, icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden md:block">
      <div className="p-6">
        <Link to="/" className="flex items-center">
          <span className="text-2xl font-bold text-gray-800 dark:text-white">ForexCRM</span>
        </Link>
      </div>
      
      <nav className="mt-6">
        <div className="px-4 space-y-1">
          {navigationItems.map((item) => (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className={`w-full flex items-center px-4 py-3 text-sm rounded-lg transition-colors ${
                currentView === item.view
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </button>
          ))}
        </div>
      </nav>
      
      <div className="absolute bottom-0 w-64 p-6">
        <button className="w-full flex items-center px-4 py-2 text-sm text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
