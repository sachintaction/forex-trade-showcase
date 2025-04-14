
import { useState } from 'react';
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Calendar, 
  DollarSign,
  Wallet,
  CreditCard,
  History,
  AlertTriangle,
  Check,
  X,
  Pencil,
  BarChart3,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';

// Mock client data
const CLIENT_DATA = {
  id: '1001',
  name: 'John Smith',
  email: 'john.smith@example.com',
  phone: '+1 (555) 123-4567',
  country: 'United States',
  city: 'New York',
  address: '123 Broadway St, Apt 45',
  joinDate: '2023-01-15',
  status: 'Active',
  balance: 25420.50,
  availableFunds: 18320.75,
  equity: 25420.50,
  margin: 7099.75,
  freeMargin: 18320.75,
  marginLevel: 358.05,
  accounts: [
    { id: 'MT4-10012345', type: 'MT4 Standard', balance: 15420.50, leverage: '1:100', openTrades: 2 },
    { id: 'MT5-10098765', type: 'MT5 ECN', balance: 10000.00, leverage: '1:30', openTrades: 1 }
  ],
  kyc: {
    status: 'Verified',
    idVerified: true,
    addressVerified: true,
    lastVerified: '2023-01-20'
  },
  activity: {
    lastLogin: '2023-04-11T14:32:00Z',
    ipAddress: '192.168.1.1',
    device: 'Chrome on Windows'
  }
};

const TRANSACTIONS = [
  { id: 'T-10045', type: 'Deposit', method: 'Credit Card', amount: 5000, status: 'Completed', date: '2023-04-01T10:25:00Z' },
  { id: 'T-10038', type: 'Withdrawal', method: 'Bank Transfer', amount: 2000, status: 'Completed', date: '2023-03-25T16:40:00Z' },
  { id: 'T-10024', type: 'Deposit', method: 'Credit Card', amount: 10000, status: 'Completed', date: '2023-03-15T09:10:00Z' },
  { id: 'T-10015', type: 'Internal Transfer', method: 'Account Transfer', amount: 3500, status: 'Completed', date: '2023-03-10T11:05:00Z' },
  { id: 'T-10003', type: 'Deposit', method: 'Bank Transfer', amount: 15000, status: 'Completed', date: '2023-02-28T14:22:00Z' },
];

const TRADES = [
  { 
    id: '10534621', 
    symbol: 'EURUSD', 
    type: 'Buy', 
    openPrice: 1.08745, 
    currentPrice: 1.09120, 
    volume: 1.2, 
    openTime: '2023-04-10T08:45:00Z',
    profit: 450.00,
    takeProfit: 1.09500,
    stopLoss: 1.08300,
  },
  { 
    id: '10534215', 
    symbol: 'GBPUSD', 
    type: 'Sell', 
    openPrice: 1.24850, 
    currentPrice: 1.24720, 
    volume: 0.5, 
    openTime: '2023-04-10T10:15:00Z',
    profit: 65.00,
    takeProfit: 1.24200,
    stopLoss: 1.25100,
  },
  { 
    id: '10533980', 
    symbol: 'GOLD', 
    type: 'Buy', 
    openPrice: 1985.45, 
    currentPrice: 1978.30, 
    volume: 0.1, 
    openTime: '2023-04-09T15:30:00Z',
    profit: -71.50,
    takeProfit: 2000.00,
    stopLoss: 1975.00,
  }
];

interface ClientDetailsProps {
  clientId: string;
  onBack: () => void;
}

const ClientDetails = ({ clientId, onBack }: ClientDetailsProps) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [editMode, setEditMode] = useState(false);
  const [clientData, setClientData] = useState(CLIENT_DATA);

  // In a real app, you would fetch client data based on the clientId
  // For this demo, we'll just use the mock data

  const handleEditToggle = () => {
    if (editMode) {
      // Save changes
      toast.success('Client details updated successfully');
    }
    setEditMode(!editMode);
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Header with back button and actions */}
      <div className="flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          <span>Back to Clients</span>
        </button>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleEditToggle}
            className={`flex items-center px-4 py-2 rounded-lg 
              ${editMode 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
          >
            {editMode ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <Pencil className="mr-2 h-4 w-4" />
                <span>Edit Client</span>
              </>
            )}
          </button>
          
          {editMode && (
            <button
              onClick={() => setEditMode(false)}
              className="flex items-center px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg"
            >
              <X className="mr-2 h-4 w-4" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>

      {/* Client summary card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex items-start justify-between">
          <div className="flex">
            <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-400">
              <User className="h-8 w-8" />
            </div>
            <div className="ml-5">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{clientData.name}</h1>
              <div className="flex items-center mt-1 text-gray-600 dark:text-gray-400">
                <Mail className="h-4 w-4 mr-1" />
                <span className="text-sm">{clientData.email}</span>
                <span className="mx-2">•</span>
                <Phone className="h-4 w-4 mr-1" />
                <span className="text-sm">{clientData.phone}</span>
                <span className="mx-2">•</span>
                <Globe className="h-4 w-4 mr-1" />
                <span className="text-sm">{clientData.country}</span>
              </div>
              <div className="flex items-center mt-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  clientData.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                  clientData.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                  'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {clientData.status}
                </span>
                <span className="ml-3 text-sm text-gray-500 dark:text-gray-400 flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Client since {new Date(clientData.joinDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">Total Balance</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              ${clientData.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {clientData.accounts.length} Trading {clientData.accounts.length === 1 ? 'Account' : 'Accounts'}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs for different sections */}
      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="accounts">Trading Accounts</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="trades">Open Trades</TabsTrigger>
        </TabsList>
        
        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</div>
                    <div className="mt-1">{clientData.name}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</div>
                    <div className="mt-1">{clientData.email}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</div>
                    <div className="mt-1">{clientData.phone}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Country</div>
                    <div className="mt-1">{clientData.country}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">City</div>
                    <div className="mt-1">{clientData.city}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Address</div>
                    <div className="mt-1">{clientData.address}</div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <button 
                  className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  onClick={() => toast.info('Edit client information dialog would open here')}
                >
                  <Pencil className="mr-1 h-4 w-4" />
                  Edit Information
                </button>
              </CardFooter>
            </Card>

            {/* Account Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Account Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Balance</div>
                    <div className="mt-1 font-medium">
                      ${clientData.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Equity</div>
                    <div className="mt-1 font-medium">
                      ${clientData.equity.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Margin</div>
                    <div className="mt-1 font-medium">
                      ${clientData.margin.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Free Margin</div>
                    <div className="mt-1 font-medium">
                      ${clientData.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Margin Level</div>
                    <div className="mt-1 font-medium">
                      {clientData.marginLevel.toLocaleString('en-US', { minimumFractionDigits: 2 })}%
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Open Trades</div>
                    <div className="mt-1 font-medium">
                      {TRADES.length}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* KYC Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  KYC Verification
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm">Verification Status</div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    clientData.kyc.status === 'Verified' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {clientData.kyc.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm">ID Verification</div>
                  {clientData.kyc.idVerified ? (
                    <Check className="h-5 w-5 text-green-500" />
                  ) : (
                    <X className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm">Address Verification</div>
                  {clientData.kyc.addressVerified ? (
                    <Check className="h-5 w-5 text-green-500" />
                  ) : (
                    <X className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Last verified: {new Date(clientData.kyc.lastVerified).toLocaleDateString()}
                </div>
              </CardContent>
              <CardFooter>
                <button 
                  className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  onClick={() => toast.info('KYC documents viewer would open here')}
                >
                  View Documents
                  <ChevronRight className="ml-1 h-4 w-4" />
                </button>
              </CardFooter>
            </Card>
            
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <History className="mr-2 h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Last Login</div>
                    <div className="text-sm">{formatDateTime(clientData.activity.lastLogin)}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">IP Address</div>
                    <div className="text-sm">{clientData.activity.ipAddress}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Device</div>
                    <div className="text-sm">{clientData.activity.device}</div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <button 
                  className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  onClick={() => toast.info('Login history would open here')}
                >
                  View Login History
                  <ChevronRight className="ml-1 h-4 w-4" />
                </button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
        
        {/* Trading Accounts Tab */}
        <TabsContent value="accounts">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Trading Accounts</h3>
              <button
                onClick={() => toast.info('New account creation dialog would open here')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
              >
                Create New Account
              </button>
            </div>
            
            <div className="px-6">
              {clientData.accounts.map((account, index) => (
                <div 
                  key={account.id}
                  className={`py-6 ${index < clientData.accounts.length - 1 ? 'border-b border-gray-200 dark:border-gray-700' : ''}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center">
                        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                          <Wallet className="h-5 w-5 text-blue-700 dark:text-blue-400" />
                        </div>
                        <div className="ml-4">
                          <h4 className="font-medium text-gray-900 dark:text-white">{account.type}</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400">ID: {account.id}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        ${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Leverage: {account.leverage}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex justify-between text-sm">
                    <div>
                      <span className="font-medium">{account.openTrades}</span> Open {account.openTrades === 1 ? 'Trade' : 'Trades'}
                    </div>
                    
                    <div className="space-x-3">
                      <button
                        onClick={() => toast.info(`Deposit dialog for account ${account.id} would open here`)}
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Deposit
                      </button>
                      <button
                        onClick={() => toast.info(`Withdrawal dialog for account ${account.id} would open here`)}
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Withdraw
                      </button>
                      <button
                        onClick={() => toast.info(`Account details for ${account.id} would open here`)}
                        className="text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        
        {/* Transactions Tab */}
        <TabsContent value="transactions">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Transaction</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Method</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {TRANSACTIONS.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{transaction.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{transaction.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {transaction.type === 'Deposit' ? (
                          <div className="flex items-center">
                            <CreditCard className="h-4 w-4 mr-1 text-gray-400" />
                            {transaction.method}
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <Wallet className="h-4 w-4 mr-1 text-gray-400" />
                            {transaction.method}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                        <span className={transaction.type === 'Withdrawal' ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}>
                          {transaction.type === 'Withdrawal' ? '-' : '+'}${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          {transaction.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatDateTime(transaction.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <button 
                onClick={() => toast.info('Transaction history page would open here')}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                View All Transactions
                <ChevronRight className="inline ml-1 h-4 w-4" />
              </button>
            </div>
          </div>
        </TabsContent>
        
        {/* Open Trades Tab */}
        <TabsContent value="trades">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Open Trades</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ticket</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Symbol</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Volume</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Open Price</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Current</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Profit/Loss</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {TRADES.map((trade) => (
                    <tr key={trade.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{trade.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{trade.symbol}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          trade.type === 'Buy' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {trade.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">{trade.volume.toFixed(2)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">{trade.openPrice.toFixed(5)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900 dark:text-white">{trade.currentPrice.toFixed(5)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                        <span className={trade.profit >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                          {trade.profit >= 0 ? '+' : ''}${trade.profit.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ClientDetails;
