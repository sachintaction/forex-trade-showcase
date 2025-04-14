
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent } from "@/components/ui/card";
import { 
  BarChart, 
  RefreshCw, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  FileText,
  Settings
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <DashboardLayout title="Dashboard">
      {/* Account Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="bg-white rounded-lg shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-500 text-sm font-medium">Balance</span>
              <DollarSign className="h-5 w-5 text-forex-primary" />
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold">$25,438.20</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">+2.5%</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white rounded-lg shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-500 text-sm font-medium">Equity</span>
              <BarChart className="h-5 w-5 text-forex-primary" />
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold">$24,892.75</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-800">-1.2%</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white rounded-lg shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-500 text-sm font-medium">Margin Level</span>
              <TrendingUp className="h-5 w-5 text-forex-primary" />
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold">5,482%</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Healthy</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white rounded-lg shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-500 text-sm font-medium">Open Positions</span>
              <TrendingDown className="h-5 w-5 text-forex-primary" />
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold">3</span>
              <span className="ml-2 text-xs text-gray-500 font-medium">Active Trades</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Open Positions */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Open Positions</h2>
          <div className="flex items-center text-sm text-gray-500">
            <span>Last updated:</span>
            <span className="ml-1">Today, 10:30 AM</span>
            <button className="ml-2 text-forex-primary hover:text-forex-secondary">
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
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
          </CardContent>
        </Card>
      </div>
      
      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/trading" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
              <TrendingUp className="h-5 w-5 text-forex-primary" />
            </div>
            <div>
              <h3 className="font-medium">Open Position</h3>
              <p className="text-xs text-gray-500">Start a new trade</p>
            </div>
          </Link>
          
          <Link to="/payments" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
              <CreditCard className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium">Deposit Funds</h3>
              <p className="text-xs text-gray-500">Add money to your account</p>
            </div>
          </Link>
          
          <Link to="/reports" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
              <FileText className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Trading History</h3>
              <p className="text-xs text-gray-500">View your past trades</p>
            </div>
          </Link>
          
          <Link to="/account" className="bg-white rounded-lg shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center">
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
    </DashboardLayout>
  );
};

export default Dashboard;
