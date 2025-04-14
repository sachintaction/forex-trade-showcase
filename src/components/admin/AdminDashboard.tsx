
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  ArrowUpRight,
  ArrowDownRight 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  // Mock data for dashboard
  const statCards = [
    {
      title: "Total Clients",
      value: "1,247",
      change: "+12.5%",
      isPositive: true,
      icon: Users
    },
    {
      title: "Total Volume (USD)",
      value: "$4.8M",
      change: "+8.2%",
      isPositive: true,
      icon: BarChart3
    },
    {
      title: "Active Trades",
      value: "328",
      change: "-3.1%",
      isPositive: false,
      icon: TrendingUp
    },
    {
      title: "Revenue (Monthly)",
      value: "$86.4K",
      change: "+14.2%",
      isPositive: true,
      icon: DollarSign
    }
  ];

  const chartData = [
    { name: 'Jan', clients: 65, volume: 240 },
    { name: 'Feb', clients: 78, volume: 310 },
    { name: 'Mar', clients: 82, volume: 280 },
    { name: 'Apr', clients: 96, volume: 420 },
    { name: 'May', clients: 104, volume: 390 },
    { name: 'Jun', clients: 112, volume: 450 }
  ];

  const recentClients = [
    { id: '1', name: 'John Smith', email: 'john.smith@example.com', country: 'United States', status: 'Active', date: '2023-04-10' },
    { id: '2', name: 'Emma Johnson', email: 'emma.j@example.com', country: 'Canada', status: 'Active', date: '2023-04-09' },
    { id: '3', name: 'Michael Chen', email: 'm.chen@example.com', country: 'Singapore', status: 'Pending', date: '2023-04-08' },
    { id: '4', name: 'Sophia Garcia', email: 's.garcia@example.com', country: 'Spain', status: 'Active', date: '2023-04-07' },
    { id: '5', name: 'Ali Hassan', email: 'a.hassan@example.com', country: 'UAE', status: 'Blocked', date: '2023-04-06' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <div 
            key={index} 
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.title}</p>
                <h3 className="text-2xl font-bold mt-1 text-gray-900 dark:text-white">{card.value}</h3>
              </div>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <card.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              {card.isPositive ? (
                <ArrowUpRight className="h-4 w-4 text-green-500" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500" />
              )}
              <span className={`ml-1 text-sm ${card.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {card.change} this month
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Client Growth & Trading Volume</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" orientation="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Bar yAxisId="left" dataKey="clients" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="volume" fill="#60a5fa" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recently Registered Clients</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Country</th>
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentClients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="py-3 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{client.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{client.email}</div>
                      </div>
                    </td>
                    <td className="py-3 text-sm text-gray-700 dark:text-gray-300">{client.country}</td>
                    <td className="py-3">
                      <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                        client.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                        client.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {client.status}
                      </span>
                    </td>
                    <td className="py-3 text-sm text-gray-700 dark:text-gray-300">{client.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-right">
            <button 
              onClick={() => {}} 
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All Clients
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
