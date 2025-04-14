
import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart, 
  TrendingUp, 
  DollarSign, 
  FileText, 
  User, 
  Settings, 
  HelpCircle,
  Bell,
  Search,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
}

const DashboardLayout = ({ children, title }: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navigationItems = [
    { name: 'Dashboard', path: '/dashboard', icon: BarChart },
    { name: 'Trading', path: '/trading', icon: TrendingUp },
    { name: 'Deposits/Withdrawals', path: '/payments', icon: DollarSign },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Profile', path: '/account', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Help Center', path: '/help', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1 h-[calc(100vh-64px)]">
        {/* Sidebar - Desktop */}
        <div className="w-64 bg-forex-primary text-white border-r border-forex-secondary hidden md:block">
          <div className="px-6 py-4 border-b border-forex-secondary flex items-center">
            <Link to="/" className="font-bold text-xl">ForexCRM</Link>
          </div>
          
          <div className="px-4 py-6">
            <div className="space-y-1">
              {navigationItems.map((item) => (
                <Link 
                  key={item.name}
                  to={item.path} 
                  className={`flex items-center px-4 py-2 text-white rounded-md transition-colors ${
                    isActive(item.path) ? 'bg-forex-secondary' : 'hover:bg-forex-secondary'
                  }`}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Mobile Sidebar (conditionally rendered) */}
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
            <div className="w-64 bg-forex-primary text-white h-full">
              <div className="px-6 py-4 border-b border-forex-secondary flex items-center justify-between">
                <Link to="/" className="font-bold text-xl">ForexCRM</Link>
                <button 
                  onClick={() => setIsSidebarOpen(false)} 
                  className="text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="px-4 py-6">
                <div className="space-y-1">
                  {navigationItems.map((item) => (
                    <Link 
                      key={item.name}
                      to={item.path} 
                      className={`flex items-center px-4 py-2 text-white rounded-md transition-colors ${
                        isActive(item.path) ? 'bg-forex-secondary' : 'hover:bg-forex-secondary'
                      }`}
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4 flex justify-between items-center shadow-sm">
            <div className="flex items-center">
              <button 
                className="md:hidden mr-4 text-forex-dark"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent w-64"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-1">
                <Bell className="h-6 w-6 text-gray-600" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-forex-accent rounded-full"></span>
              </button>
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-forex-primary text-white flex items-center justify-center mr-2">
                  <span className="font-medium text-sm">JD</span>
                </div>
                <span className="font-medium mr-1 hidden sm:inline-block">John Doe</span>
                <ChevronDown className="h-4 w-4 text-gray-600" />
              </div>
            </div>
          </div>
          
          {/* Dashboard content */}
          <div className="flex-1 overflow-auto p-6 bg-gray-50">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-2xl font-bold mb-2 sm:mb-0">{title}</h1>
            </div>
            
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
