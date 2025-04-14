
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { 
  Check, TrendingUp, TrendingDown, BarChart3, PieChart, History, 
  Calendar, Award, Shield, AlertCircle, Info, Users, Clock
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

// Sample trade history data
const tradeHistory = [
  { id: 1, symbol: 'EUR/USD', type: 'Buy', openDate: '2023-03-15', closeDate: '2023-03-16', profit: 1.8, pips: 18 },
  { id: 2, symbol: 'GBP/JPY', type: 'Sell', openDate: '2023-03-18', closeDate: '2023-03-19', profit: -0.5, pips: -5 },
  { id: 3, symbol: 'XAU/USD', type: 'Buy', openDate: '2023-03-20', closeDate: '2023-03-22', profit: 2.3, pips: 23 },
  { id: 4, symbol: 'USD/CAD', type: 'Sell', openDate: '2023-03-25', closeDate: '2023-03-26', profit: 1.2, pips: 12 },
  { id: 5, symbol: 'EUR/GBP', type: 'Buy', openDate: '2023-03-28', closeDate: '2023-03-29', profit: -0.8, pips: -8 },
];

// Sample active trades
const activeTrades = [
  { id: 1, symbol: 'EUR/USD', type: 'Buy', openDate: '2023-04-02', currentProfit: 0.7, pips: 7, openPrice: 1.08245, currentPrice: 1.08315 },
  { id: 2, symbol: 'USD/JPY', type: 'Sell', openDate: '2023-04-05', currentProfit: -0.3, pips: -3, openPrice: 153.425, currentPrice: 153.455 },
];

type Trader = {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  profit: number;
  subscribers: number;
  winRate: number;
  averageTrade: number;
  expertise: string[];
  verified: boolean;
  description: string;
  trades: number;
  risk: string;
  activeMonths: number;
  monthlySharpe: number;
  performance: number[];
};

interface TraderDetailsProps {
  trader: Trader;
  onStartCopying: () => void;
  investment: number;
  setInvestment: (value: number) => void;
  riskLevel: number;
  setRiskLevel: (value: number) => void;
}

const TraderDetails = ({ 
  trader, 
  onStartCopying,
  investment,
  setInvestment,
  riskLevel,
  setRiskLevel
}: TraderDetailsProps) => {
  const [selectedTab, setSelectedTab] = useState('performance');

  // Convert performance array to chart data
  const performanceData = trader.performance.map((value, index) => ({
    month: `Month ${index + 1}`,
    value: value
  }));

  // Calculate potential return based on investment and risk level
  const potentialMonthlyReturn = ((trader.averageTrade * trader.winRate / 100) * (riskLevel / 100) * (investment / 1000)).toFixed(2);

  return (
    <div className="py-4">
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {/* Left column - Trader info */}
        <div className="flex-1">
          <div className="flex items-start gap-4 mb-4">
            <img src={trader.avatar} alt={trader.name} className="h-16 w-16 rounded-full" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold">{trader.name}</h2>
                {trader.verified && (
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    <Check className="h-3 w-3 mr-1" /> Verified
                  </Badge>
                )}
              </div>
              <p className="text-gray-500">@{trader.handle}</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1 text-sm">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span>{trader.subscribers} followers</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>{trader.activeMonths} months active</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-gray-700 mb-6">
            {trader.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">Total Profit</span>
              </div>
              <p className="text-xl font-bold text-green-700 mt-1">+{trader.profit}%</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">Win Rate</span>
              </div>
              <p className="text-xl font-bold text-blue-700 mt-1">{trader.winRate}%</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-purple-600" />
                <span className="text-sm text-gray-600">Avg. Trade</span>
              </div>
              <p className="text-xl font-bold text-purple-700 mt-1">{trader.averageTrade}%</p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-amber-600" />
                <span className="text-sm text-gray-600">Total Trades</span>
              </div>
              <p className="text-xl font-bold text-amber-700 mt-1">{trader.trades}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Risk Level</span>
              </div>
              <Badge 
                className={`
                  ${trader.risk === 'Low' ? 'bg-green-100 text-green-800 border-green-200' : 
                    trader.risk === 'Medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : 
                    'bg-red-100 text-red-800 border-red-200'}
                `}
              >
                {trader.risk}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-600" />
                <span className="font-medium">Monthly Sharpe Ratio</span>
              </div>
              <span className="font-medium">{trader.monthlySharpe}</span>
            </div>
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-gray-500" />
              <span className="text-sm text-gray-600">
                Sharpe ratio measures risk-adjusted performance. Higher is better.
              </span>
            </div>
          </div>
        </div>

        {/* Right column - Copy settings */}
        <div className="md:w-80 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Start Copying</h3>
          
          <div className="space-y-6">
            <div>
              <Label htmlFor="investment-amount">Investment Amount (USD)</Label>
              <div className="relative mt-1">
                <Input 
                  id="investment-amount" 
                  type="number" 
                  min="100"
                  max="50000"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                  className="pr-12"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <span className="text-gray-500">USD</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Minimum $100, Maximum $50,000
              </p>
            </div>

            <div>
              <div className="flex justify-between">
                <Label htmlFor="risk-level">Risk Level: {riskLevel}%</Label>
              </div>
              <Slider 
                id="risk-level"
                min={10} 
                max={100} 
                step={5}
                value={[riskLevel]}
                onValueChange={(value) => setRiskLevel(value[0])}
                className="mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Conservative</span>
                <span>Aggressive</span>
              </div>
            </div>

            <div className="bg-blue-50 p-3 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <PieChart className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Potential Return</span>
              </div>
              <p className="text-2xl font-bold text-blue-700">
                ${potentialMonthlyReturn}
                <span className="text-sm font-normal"> / month*</span>
              </p>
              <p className="text-xs text-blue-600 mt-1">
                *Estimated based on historical performance
              </p>
            </div>

            <div className="bg-yellow-50 p-3 rounded-md">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                <p className="text-xs text-yellow-700">
                  Past performance is not indicative of future results. Copy trading involves risk of loss.
                </p>
              </div>
            </div>

            <Button 
              className="w-full" 
              onClick={onStartCopying}
            >
              Start Copying
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs for trader details */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="w-full border-b">
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" /> Performance
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="h-4 w-4" /> Trade History
          </TabsTrigger>
          <TabsTrigger value="active" className="flex items-center gap-2">
            <Clock className="h-4 w-4" /> Active Trades
          </TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="pt-4">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={2} 
                  name="Monthly Profit %" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="history" className="pt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Symbol</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Open Date</TableHead>
                <TableHead>Close Date</TableHead>
                <TableHead>Profit</TableHead>
                <TableHead>Pips</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tradeHistory.map((trade) => (
                <TableRow key={trade.id}>
                  <TableCell className="font-medium">{trade.symbol}</TableCell>
                  <TableCell className={trade.type === 'Buy' ? 'text-green-600' : 'text-red-600'}>
                    {trade.type}
                  </TableCell>
                  <TableCell>{trade.openDate}</TableCell>
                  <TableCell>{trade.closeDate}</TableCell>
                  <TableCell className={trade.profit >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {trade.profit >= 0 ? '+' : ''}{trade.profit}%
                  </TableCell>
                  <TableCell className={trade.pips >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {trade.pips >= 0 ? '+' : ''}{trade.pips}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="active" className="pt-4">
          {activeTrades.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Open Date</TableHead>
                  <TableHead>Open Price</TableHead>
                  <TableHead>Current Price</TableHead>
                  <TableHead>Current P/L</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeTrades.map((trade) => (
                  <TableRow key={trade.id}>
                    <TableCell className="font-medium">{trade.symbol}</TableCell>
                    <TableCell className={trade.type === 'Buy' ? 'text-green-600' : 'text-red-600'}>
                      {trade.type}
                    </TableCell>
                    <TableCell>{trade.openDate}</TableCell>
                    <TableCell>{trade.openPrice}</TableCell>
                    <TableCell>{trade.currentPrice}</TableCell>
                    <TableCell className={trade.currentProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {trade.currentProfit >= 0 ? '+' : ''}{trade.currentProfit}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No active trades at the moment</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TraderDetails;
