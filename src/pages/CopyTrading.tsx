
import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Search, Filter, TrendingUp, Users, BarChart, UserPlus, 
  DollarSign, Percent, AlertCircle, Info, Copy, Settings, Shield, Clock
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TopTraderCard from '../components/copy-trading/TopTraderCard';
import TraderDetails from '../components/copy-trading/TraderDetails';
import { Badge } from '@/components/ui/badge';

// Sample data for top traders
const topTraders = [
  {
    id: 1,
    name: 'Alex Smith',
    handle: 'alextrader',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    profit: 67.8,
    subscribers: 842,
    winRate: 76,
    averageTrade: 2.3,
    expertise: ['Forex', 'Commodities'],
    verified: true,
    description: 'Professional trader with 8+ years experience. Specializing in EUR/USD and Gold trading.',
    trades: 1267,
    risk: 'Medium',
    activeMonths: 18,
    monthlySharpe: 1.8,
    performance: [45, 62, 78, 58, 65, 67, 85, 72, 69, 75, 80, 83]
  },
  {
    id: 2,
    name: 'Sarah Chen',
    handle: 'sarahtrader',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    profit: 52.3,
    subscribers: 621,
    winRate: 68,
    averageTrade: 1.8,
    expertise: ['Indices', 'Crypto'],
    verified: true,
    description: 'Technical analyst and swing trader. Focus on US indices and major cryptocurrency pairs.',
    trades: 986,
    risk: 'Medium-High',
    activeMonths: 12,
    monthlySharpe: 1.5,
    performance: [38, 45, 52, 65, 59, 48, 62, 70, 65, 58, 72, 75]
  },
  {
    id: 3,
    name: 'Mark Johnson',
    handle: 'markjfx',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    profit: 94.2,
    subscribers: 1453,
    winRate: 71,
    averageTrade: 3.1,
    expertise: ['Forex', 'Metals'],
    verified: true,
    description: 'Former bank analyst with focus on major currency pairs and precious metals.',
    trades: 2341,
    risk: 'High',
    activeMonths: 24,
    monthlySharpe: 1.6,
    performance: [62, 75, 68, 81, 77, 85, 92, 88, 95, 89, 92, 97]
  },
  {
    id: 4,
    name: 'Maya Patel',
    handle: 'mayatrading',
    avatar: 'https://randomuser.me/api/portraits/women/62.jpg',
    profit: 38.6,
    subscribers: 289,
    winRate: 65,
    averageTrade: 1.2,
    expertise: ['Forex', 'Indices'],
    verified: false,
    description: 'Conservative trader focused on low-risk strategies and consistent returns.',
    trades: 765,
    risk: 'Low',
    activeMonths: 9,
    monthlySharpe: 2.1,
    performance: [22, 28, 32, 35, 39, 36, 41, 39, 42, 40, 43, 45]
  },
  {
    id: 5,
    name: 'David Wilson',
    handle: 'davewils',
    avatar: 'https://randomuser.me/api/portraits/men/42.jpg',
    profit: 73.1,
    subscribers: 724,
    winRate: 63,
    averageTrade: 2.7,
    expertise: ['Indices', 'Commodities'],
    verified: true,
    description: 'Day trader specializing in commodities and US stock indices.',
    trades: 1682,
    risk: 'Medium-High',
    activeMonths: 15,
    monthlySharpe: 1.4,
    performance: [41, 53, 60, 68, 65, 59, 72, 80, 75, 81, 78, 76]
  },
  {
    id: 6,
    name: 'Emma Lewis',
    handle: 'emmalfx',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    profit: 46.9,
    subscribers: 412,
    winRate: 69,
    averageTrade: 1.5,
    expertise: ['Crypto', 'Forex'],
    verified: false,
    description: 'Crypto specialist with experience in forex markets. Focus on BTC, ETH and EUR/USD.',
    trades: 932,
    risk: 'Medium',
    activeMonths: 11,
    monthlySharpe: 1.7,
    performance: [28, 36, 41, 39, 42, 45, 50, 48, 52, 55, 58, 62]
  }
];

// Sample current copied traders
const copiedTraders = [
  {
    id: 1,
    name: 'Alex Smith',
    handle: 'alextrader',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    profit: 67.8,
    copiedSince: '2023-02-15',
    yourProfit: 8.4,
    yourInvestment: 1000,
    riskLevel: 70, // percentage of risk you're copying
    status: 'active'
  },
  {
    id: 3,
    name: 'Mark Johnson',
    handle: 'markjfx',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    profit: 94.2,
    copiedSince: '2023-05-22',
    yourProfit: 12.6,
    yourInvestment: 2000,
    riskLevel: 50,
    status: 'active'
  }
];

const CopyTrading = () => {
  const [selectedTab, setSelectedTab] = useState('discover');
  const [selectedTrader, setSelectedTrader] = useState<number | null>(null);
  const [showTraderDetails, setShowTraderDetails] = useState(false);
  const [riskLevel, setRiskLevel] = useState(50);
  const [investment, setInvestment] = useState(1000);
  const [searchQuery, setSearchQuery] = useState('');

  // Find the trader details when selected
  const traderDetails = selectedTrader 
    ? topTraders.find(trader => trader.id === selectedTrader)
    : null;
  
  // Filter traders based on search query
  const filteredTraders = topTraders.filter(trader => 
    trader.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trader.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trader.expertise.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleStartCopying = () => {
    // In a real app, this would send a request to start copying the trader
    console.log('Start copying trader:', selectedTrader, 'with investment:', investment, 'and risk level:', riskLevel);
    // Would add the trader to copiedTraders
  };

  return (
    <DashboardLayout title="Copy Trading">
      <div className="mb-6">
        <div className="max-w-4xl">
          <h1 className="text-2xl font-bold mb-2">Copy Trading</h1>
          <p className="text-gray-600">
            Automatically copy top-performing traders. Choose from verified traders, set your risk level, 
            and let our system mirror their trades in your account.
          </p>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="discover" className="flex items-center gap-2">
            <Search className="h-4 w-4" /> Discover Traders
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="flex items-center gap-2">
            <Users className="h-4 w-4" /> My Portfolio
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" /> Risk Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discover">
          <div className="mb-6 flex flex-col md:flex-row gap-4 items-start">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input 
                placeholder="Search traders by name, tag, or market..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="flex gap-2 items-center">
              <Filter className="h-4 w-4" /> Filters
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTraders.map(trader => (
              <TopTraderCard 
                key={trader.id} 
                trader={trader} 
                onViewProfile={() => {
                  setSelectedTrader(trader.id);
                  setShowTraderDetails(true);
                }}
                onStartCopying={() => {
                  setSelectedTrader(trader.id);
                  setShowTraderDetails(true);
                }}
              />
            ))}
          </div>

          {filteredTraders.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium">No traders found</h3>
              <p className="text-gray-500 mt-2">
                Try adjusting your search or filters to find what you're looking for.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="portfolio">
          {copiedTraders.length > 0 ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Summary</CardTitle>
                    <CardDescription>Overview of your copy trading performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-500">Total Investment</p>
                        <p className="text-2xl font-bold">$3,000.00</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total Profit</p>
                        <p className="text-2xl font-bold text-green-600">+$336.00</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Return Rate</p>
                        <p className="text-2xl font-bold text-green-600">+11.2%</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Copied Traders</p>
                        <p className="text-2xl font-bold">{copiedTraders.length}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Risk Allocation</CardTitle>
                    <CardDescription>How your risk is distributed</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {copiedTraders.map(trader => (
                        <div key={trader.id} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <img 
                              src={trader.avatar} 
                              alt={trader.name} 
                              className="h-8 w-8 rounded-full mr-3" 
                            />
                            <div>
                              <p className="font-medium">{trader.name}</p>
                              <p className="text-xs text-gray-500">@{trader.handle}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">${trader.yourInvestment}</p>
                            <div className="flex items-center gap-1">
                              <Shield className="h-3 w-3 text-blue-500" />
                              <p className="text-xs">{trader.riskLevel}% risk</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <h3 className="text-lg font-medium mb-4">Your Copy Trading Portfolio</h3>
              
              <div className="space-y-4">
                {copiedTraders.map(trader => (
                  <Card key={trader.id}>
                    <CardContent className="p-0">
                      <div className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start">
                            <img 
                              src={trader.avatar} 
                              alt={trader.name} 
                              className="h-12 w-12 rounded-full mr-4" 
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-lg">{trader.name}</h3>
                                <Badge variant="outline" className="text-xs h-5 bg-green-50 text-green-700 border-green-200">
                                  Active
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-500">@{trader.handle}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                <Clock className="h-3 w-3 inline mr-1" />
                                Copying since {new Date(trader.copiedSince).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-500">Trader Performance</div>
                            <div className="text-xl font-bold text-green-600">+{trader.profit}%</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 border-t pt-4">
                          <div>
                            <p className="text-sm text-gray-500">Your Investment</p>
                            <p className="text-xl font-semibold">${trader.yourInvestment}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Your Profit</p>
                            <p className="text-xl font-semibold text-green-600">+${trader.yourProfit}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Return Rate</p>
                            <p className="text-xl font-semibold text-green-600">
                              +{((trader.yourProfit / trader.yourInvestment) * 100).toFixed(1)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Risk Level</p>
                            <div className="flex items-center gap-2">
                              <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div 
                                  className="bg-blue-600 h-2.5 rounded-full" 
                                  style={{ width: `${trader.riskLevel}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium">{trader.riskLevel}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              setSelectedTrader(trader.id);
                              setShowTraderDetails(true);
                            }}
                          >
                            View Profile
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                          >
                            Edit Settings
                          </Button>
                          <Button 
                            variant="destructive" 
                            size="sm"
                          >
                            Stop Copying
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium">You're not copying any traders yet</h3>
              <p className="text-gray-500 mt-2 max-w-md mx-auto">
                Discover top-performing traders and start copying their trades automatically.
              </p>
              <Button 
                className="mt-4"
                onClick={() => setSelectedTab('discover')}
              >
                Discover Traders
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Global Risk Settings</CardTitle>
              <CardDescription>Control your overall risk preferences for copy trading</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Maximum Investment per Trader</h3>
                <div className="flex gap-4 items-center">
                  <div className="relative flex-1">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input 
                      type="number" 
                      placeholder="5000" 
                      className="pl-10"
                      defaultValue="5000"
                    />
                  </div>
                  <Button variant="outline">Apply</Button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  This is the maximum amount you can allocate to any single trader.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Total Portfolio Risk</h3>
                <div className="flex gap-4 items-center">
                  <div className="relative flex-1">
                    <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input 
                      type="number" 
                      placeholder="30" 
                      className="pl-10"
                      defaultValue="30"
                    />
                  </div>
                  <Button variant="outline">Apply</Button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  The percentage of your total account balance available for copy trading.
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-md">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-800">Risk Warning</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      Copy trading involves risk. Past performance of a copied trader is not a reliable indicator of future results. 
                      Only allocate funds you can afford to lose and consider your risk tolerance before investing.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Settings</CardTitle>
                <CardDescription>Fine-tune your copy trading preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="max-trades">Maximum Open Trades</Label>
                    <Input id="max-trades" type="number" defaultValue="10" />
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum number of trades to be open simultaneously
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="max-drawdown">Maximum Drawdown (%)</Label>
                    <Input id="max-drawdown" type="number" defaultValue="20" />
                    <p className="text-xs text-gray-500 mt-1">
                      Stop copying if losses exceed this percentage
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="min-duration">Minimum Trader History (months)</Label>
                    <Input id="min-duration" type="number" defaultValue="3" />
                    <p className="text-xs text-gray-500 mt-1">
                      Only copy traders with at least this many months of history
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="min-trades">Minimum Trades</Label>
                    <Input id="min-trades" type="number" defaultValue="50" />
                    <p className="text-xs text-gray-500 mt-1">
                      Only copy traders with at least this many executed trades
                    </p>
                  </div>
                </div>

                <Button className="w-full md:w-auto">Save Settings</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Trader Details Dialog */}
      {traderDetails && (
        <Dialog open={showTraderDetails} onOpenChange={setShowTraderDetails}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Trader Profile</DialogTitle>
              <DialogDescription>
                Review this trader's performance and start copying
              </DialogDescription>
            </DialogHeader>
            <TraderDetails 
              trader={traderDetails} 
              onStartCopying={handleStartCopying} 
              investment={investment}
              setInvestment={setInvestment}
              riskLevel={riskLevel}
              setRiskLevel={setRiskLevel}
            />
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
};

export default CopyTrading;
