
import { 
  BarChart, 
  RefreshCw, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  User, 
  CreditCard, 
  FileText, 
  Settings, 
  HelpCircle,
  Bell,
  Search,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const DashboardPreview = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden shadow-lg bg-white">
      <div className="flex h-[600px]">
        {/* Sidebar - Desktop */}
        <div className="w-64 bg-forex-primary text-white border-r border-forex-secondary hidden md:block">
          <div className="px-6 py-4 border-b border-forex-secondary flex items-center">
            <span className="font-bold text-xl">ForexCRM</span>
          </div>
          
          <div className="px-4 py-6">
            <div className="space-y-1">
              <Link to="#" className="flex items-center px-4 py-2 text-white bg-forex-secondary rounded-md">
                <BarChart className="h-5 w-5 mr-3" />
                Dashboard
              </Link>
              <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                <TrendingUp className="h-5 w-5 mr-3" />
                Trading
              </Link>
              <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                <DollarSign className="h-5 w-5 mr-3" />
                Deposit/Withdraw
              </Link>
              <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                <FileText className="h-5 w-5 mr-3" />
                Reports
              </Link>
              <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                <User className="h-5 w-5 mr-3" />
                Profile
              </Link>
              <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                <Settings className="h-5 w-5 mr-3" />
                Settings
              </Link>
              <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                <HelpCircle className="h-5 w-5 mr-3" />
                Help Center
              </Link>
            </div>
          </div>
        </div>
        
        {/* Mobile Sidebar (conditionally rendered) */}
        {isSidebarOpen && (
          <div className="absolute inset-0 bg-black bg-opacity-50 z-50 md:hidden">
            <div className="w-64 bg-forex-primary text-white h-full">
              <div className="px-6 py-4 border-b border-forex-secondary flex items-center justify-between">
                <span className="font-bold text-xl">ForexCRM</span>
                <button 
                  onClick={() => setIsSidebarOpen(false)} 
                  className="text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="px-4 py-6">
                <div className="space-y-1">
                  <Link to="#" className="flex items-center px-4 py-2 text-white bg-forex-secondary rounded-md">
                    <BarChart className="h-5 w-5 mr-3" />
                    Dashboard
                  </Link>
                  <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                    <TrendingUp className="h-5 w-5 mr-3" />
                    Trading
                  </Link>
                  <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                    <DollarSign className="h-5 w-5 mr-3" />
                    Deposit/Withdraw
                  </Link>
                  <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                    <FileText className="h-5 w-5 mr-3" />
                    Reports
                  </Link>
                  <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                    <User className="h-5 w-5 mr-3" />
                    Profile
                  </Link>
                  <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                    <Settings className="h-5 w-5 mr-3" />
                    Settings
                  </Link>
                  <Link to="#" className="flex items-center px-4 py-2 text-white hover:bg-forex-secondary rounded-md transition-colors">
                    <HelpCircle className="h-5 w-5 mr-3" />
                    Help Center
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4 flex justify-between items-center">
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
              <h1 className="text-2xl font-bold mb-2 sm:mb-0">Dashboard</h1>
              <div className="flex items-center text-sm text-gray-500">
                <span>Last updated:</span>
                <span className="ml-1">Today, 10:30 AM</span>
                <button className="ml-2 text-forex-primary hover:text-forex-secondary">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            {/* Account Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-500 text-sm font-medium">Balance</span>
                  <DollarSign className="h-5 w-5 text-forex-primary" />
                </div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold">$25,438.20</span>
                  <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">+2.5%</span>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-500 text-sm font-medium">Equity</span>
                  <BarChart className="h-5 w-5 text-forex-primary" />
                </div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold">$24,892.75</span>
                  <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-800">-1.2%</span>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-500 text-sm font-medium">Margin Level</span>
                  <TrendingUp className="h-5 w-5 text-forex-primary" />
                </div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold">5,482%</span>
                  <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Healthy</span>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-500 text-sm font-medium">Open Positions</span>
                  <TrendingDown className="h-5 w-5 text-forex-primary" />
                </div>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold">3</span>
                  <span className="ml-2 text-xs text-gray-500 font-medium">Active Trades</span>
                </div>
              </div>
            </div>
            
            {/* Open Positions */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-4">Open Positions</h2>
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Symbol</th>
                      <th className="px-6 py-3 bg-gray-50 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 bg-gray-50 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Volume</th>
                      <th className="px-6 py-3 bg-gray-50 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Open Price</th>
                      <th className="px-6 py-3 bg-gray-50 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Current Price</th>
                      <th className="px-6 py-3 bg-gray-50 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">P/L</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">EUR/USD</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-600">Buy</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">0.50</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">1.08423</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">1.08475</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-600">+$26.00</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">GBP/JPY</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-600">Sell</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">0.25</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">183.245</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">183.356</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-600">-$18.25</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">XAU/USD</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-600">Buy</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">0.10</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">2345.67</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right">2358.92</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-600">+$132.50</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div>
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link to="#" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <TrendingUp className="h-5 w-5 text-forex-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Open Position</h3>
                    <p className="text-xs text-gray-500">Start a new trade</p>
                  </div>
                </Link>
                
                <Link to="#" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <CreditCard className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Deposit Funds</h3>
                    <p className="text-xs text-gray-500">Add money to your account</p>
                  </div>
                </Link>
                
                <Link to="#" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <FileText className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Trading History</h3>
                    <p className="text-xs text-gray-500">View your past trades</p>
                  </div>
                </Link>
                
                <Link to="#" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mr-3">
                    <Settings className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Account Settings</h3>
                    <p className="text-xs text-gray-500">Manage your preferences</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;
