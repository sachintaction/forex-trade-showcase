
import { Link } from 'react-router-dom';
import { 
  BarChart, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut,
  Building,
  Menu,
  ChevronRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AdminView = 'dashboard' | 'clients' | 'transactions' | 'settings' | 'brokers';

interface AdminSidebarProps {
  currentView: AdminView;
  onViewChange: (view: AdminView) => void;
}

const AdminSidebar = ({ currentView, onViewChange }: AdminSidebarProps) => {
  const navigationItems = [
    { name: 'Dashboard', view: 'dashboard' as AdminView, icon: BarChart, description: 'Overview & analytics' },
    { name: 'Clients', view: 'clients' as AdminView, icon: Users, description: 'Manage client accounts' },
    { name: 'Brokers', view: 'brokers' as AdminView, icon: Building, description: 'Forex broker management' },
    { name: 'Transactions', view: 'transactions' as AdminView, icon: CreditCard, description: 'Payment history' },
    { name: 'Settings', view: 'settings' as AdminView, icon: Settings, description: 'System configuration' },
  ];

  return (
    <>
      {/* Mobile Sidebar Trigger */}
      <div className="fixed top-0 left-0 z-40 md:hidden p-4">
        <Button variant="outline" size="icon" className="rounded-full">
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden md:flex flex-col h-screen fixed left-0 top-0">
        <div className="p-6">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-gray-800 dark:text-white">ForexCRM</span>
          </Link>
        </div>
        
        <nav className="mt-6 flex-1 overflow-y-auto">
          <div className="px-4 space-y-1">
            {navigationItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => onViewChange(item.view)}
                  className={cn(
                    "w-full flex items-center px-4 py-3 text-sm rounded-lg transition-colors group",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                  )}
                >
                  <item.icon className={cn("h-5 w-5 mr-3", isActive && "text-primary")} />
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{item.description}</span>
                  </div>
                  {isActive && (
                    <ChevronRight className="ml-auto h-4 w-4 text-primary opacity-70" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
        
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <button className="w-full flex items-center px-4 py-2 text-sm text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <LogOut className="h-5 w-5 mr-3" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
