
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, RefreshCw, Eye, ArrowDownUp, Search } from 'lucide-react';
import { useState } from 'react';

// Sample market data
const marketData = [
  { pair: 'EUR/USD', bid: 1.08245, ask: 1.08259, change: 0.12, direction: 'up' },
  { pair: 'GBP/USD', bid: 1.25634, ask: 1.25651, change: -0.05, direction: 'down' },
  { pair: 'USD/JPY', bid: 153.425, ask: 153.445, change: 0.27, direction: 'up' },
  { pair: 'USD/CHF', bid: 0.90212, ask: 0.90231, change: -0.03, direction: 'down' },
  { pair: 'AUD/USD', bid: 0.67345, ask: 0.67359, change: 0.08, direction: 'up' },
  { pair: 'USD/CAD', bid: 1.35672, ask: 1.35691, change: 0.14, direction: 'up' },
  { pair: 'NZD/USD', bid: 0.61234, ask: 0.61249, change: -0.06, direction: 'down' },
  { pair: 'EUR/GBP', bid: 0.86154, ask: 0.86169, change: 0.03, direction: 'up' },
];

// Sample open positions data
const openPositions = [
  { id: 1, symbol: 'EUR/USD', type: 'Buy', volume: 0.50, openPrice: 1.08423, currentPrice: 1.08475, profit: 26.00, direction: 'up' },
  { id: 2, symbol: 'GBP/JPY', type: 'Sell', volume: 0.25, openPrice: 183.245, currentPrice: 183.356, profit: -18.25, direction: 'down' },
  { id: 3, symbol: 'XAU/USD', type: 'Buy', volume: 0.10, openPrice: 2345.67, currentPrice: 2358.92, profit: 132.50, direction: 'up' },
];

// Sample order history data
const orderHistory = [
  { id: 1, symbol: 'EUR/USD', type: 'Buy', volume: 0.30, openPrice: 1.07856, closePrice: 1.08123, profit: 80.10, openDate: '2023-04-10 09:23:45', closeDate: '2023-04-10 14:35:12' },
  { id: 2, symbol: 'USD/JPY', type: 'Sell', volume: 0.50, openPrice: 152.673, closePrice: 152.425, profit: 124.00, openDate: '2023-04-09 16:45:32', closeDate: '2023-04-10 10:15:40' },
  { id: 3, symbol: 'GBP/USD', type: 'Buy', volume: 0.20, openPrice: 1.24897, closePrice: 1.24756, profit: -28.20, openDate: '2023-04-08 11:12:09', closeDate: '2023-04-08 15:48:33' },
  { id: 4, symbol: 'AUD/USD', type: 'Sell', volume: 0.40, openPrice: 0.67521, closePrice: 0.67342, profit: 71.60, openDate: '2023-04-07 08:03:27', closeDate: '2023-04-07 16:32:18' },
  { id: 5, symbol: 'EUR/GBP', type: 'Buy', volume: 0.15, openPrice: 0.85923, closePrice: 0.86047, profit: 18.60, openDate: '2023-04-06 13:27:54', closeDate: '2023-04-06 17:15:42' },
];

const Trading = () => {
  const [selectedPair, setSelectedPair] = useState(marketData[0]);
  const [orderType, setOrderType] = useState('buy');
  const [orderVolume, setOrderVolume] = useState(0.01);
  
  return (
    <DashboardLayout title="Trading">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Market Watch</CardTitle>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <RefreshCw className="h-4 w-4" /> Refresh
                </Button>
              </div>
              <CardDescription>Latest market prices and movements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input 
                  type="text" 
                  placeholder="Search currency pairs..." 
                  className="pl-9 w-full border border-gray-200 rounded-md py-2 text-sm"
                />
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium">Symbol</th>
                      <th className="text-right py-3 px-4 font-medium">Bid</th>
                      <th className="text-right py-3 px-4 font-medium">Ask</th>
                      <th className="text-right py-3 px-4 font-medium">Change %</th>
                      <th className="text-right py-3 px-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {marketData.map((item) => (
                      <tr key={item.pair} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedPair(item)}>
                        <td className="py-3 px-4 font-medium">{item.pair}</td>
                        <td className="text-right py-3 px-4">{item.bid.toFixed(5)}</td>
                        <td className="text-right py-3 px-4">{item.ask.toFixed(5)}</td>
                        <td className={`text-right py-3 px-4 ${item.direction === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          <div className="flex items-center justify-end">
                            {item.direction === 'up' ? (
                              <TrendingUp className="h-4 w-4 mr-1" />
                            ) : (
                              <TrendingDown className="h-4 w-4 mr-1" />
                            )}
                            {item.change.toFixed(2)}%
                          </div>
                        </td>
                        <td className="text-right py-3 px-4">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={(e) => { e.stopPropagation(); setSelectedPair(item); }}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>New Order</CardTitle>
              <CardDescription>Trade {selectedPair.pair}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Symbol</span>
                  <span className="font-medium">{selectedPair.pair}</span>
                </div>
                <div className="grid grid-cols-2 mb-4">
                  <div className="border-r">
                    <div className="text-sm text-gray-500">Bid</div>
                    <div className="text-lg font-medium text-red-600">{selectedPair.bid.toFixed(5)}</div>
                  </div>
                  <div className="pl-4">
                    <div className="text-sm text-gray-500">Ask</div>
                    <div className="text-lg font-medium text-green-600">{selectedPair.ask.toFixed(5)}</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">Order Type</div>
                  <div className="flex border rounded-md overflow-hidden">
                    <button 
                      className={`flex-1 py-2 text-center ${orderType === 'buy' ? 'bg-green-100 text-green-700' : 'bg-white hover:bg-gray-50'}`}
                      onClick={() => setOrderType('buy')}
                    >
                      Buy
                    </button>
                    <button 
                      className={`flex-1 py-2 text-center ${orderType === 'sell' ? 'bg-red-100 text-red-700' : 'bg-white hover:bg-gray-50'}`}
                      onClick={() => setOrderType('sell')}
                    >
                      Sell
                    </button>
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="text-sm text-gray-500 mb-1 block">Volume (Lots)</label>
                  <div className="flex border rounded-md overflow-hidden">
                    <button 
                      className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
                      onClick={() => setOrderVolume(prev => Math.max(0.01, prev - 0.01))}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={orderVolume}
                      onChange={(e) => setOrderVolume(Number(e.target.value))}
                      step="0.01"
                      min="0.01"
                      className="flex-1 text-center"
                    />
                    <button 
                      className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
                      onClick={() => setOrderVolume(prev => prev + 0.01)}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <Button 
                  className={`w-full ${orderType === 'buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                >
                  {orderType === 'buy' ? 'Buy' : 'Sell'} {selectedPair.pair}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="mt-6">
        <Tabs defaultValue="positions">
          <TabsList>
            <TabsTrigger value="positions">Open Positions</TabsTrigger>
            <TabsTrigger value="history">Order History</TabsTrigger>
          </TabsList>
          
          <TabsContent value="positions" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Symbol</th>
                        <th className="text-right py-3 px-4 font-medium">Type</th>
                        <th className="text-right py-3 px-4 font-medium">Volume</th>
                        <th className="text-right py-3 px-4 font-medium">Open Price</th>
                        <th className="text-right py-3 px-4 font-medium">Current Price</th>
                        <th className="text-right py-3 px-4 font-medium">P/L</th>
                        <th className="text-right py-3 px-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openPositions.map((position) => (
                        <tr key={position.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{position.symbol}</td>
                          <td className={`text-right py-3 px-4 ${position.type === 'Buy' ? 'text-green-600' : 'text-red-600'}`}>
                            {position.type}
                          </td>
                          <td className="text-right py-3 px-4">{position.volume.toFixed(2)}</td>
                          <td className="text-right py-3 px-4">{position.openPrice.toFixed(5)}</td>
                          <td className="text-right py-3 px-4">{position.currentPrice.toFixed(5)}</td>
                          <td className={`text-right py-3 px-4 ${position.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            <div className="flex items-center justify-end">
                              {position.direction === 'up' ? (
                                <TrendingUp className="h-4 w-4 mr-1" />
                              ) : (
                                <TrendingDown className="h-4 w-4 mr-1" />
                              )}
                              ${Math.abs(position.profit).toFixed(2)}
                            </div>
                          </td>
                          <td className="text-right py-3 px-4">
                            <Button variant="outline" size="sm">Close</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="history" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium">Symbol</th>
                        <th className="text-right py-3 px-4 font-medium">Type</th>
                        <th className="text-right py-3 px-4 font-medium">Volume</th>
                        <th className="text-right py-3 px-4 font-medium">Open Price</th>
                        <th className="text-right py-3 px-4 font-medium">Close Price</th>
                        <th className="text-right py-3 px-4 font-medium">P/L</th>
                        <th className="text-left py-3 px-4 font-medium">Open Date</th>
                        <th className="text-left py-3 px-4 font-medium">Close Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderHistory.map((order) => (
                        <tr key={order.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{order.symbol}</td>
                          <td className={`text-right py-3 px-4 ${order.type === 'Buy' ? 'text-green-600' : 'text-red-600'}`}>
                            {order.type}
                          </td>
                          <td className="text-right py-3 px-4">{order.volume.toFixed(2)}</td>
                          <td className="text-right py-3 px-4">{order.openPrice.toFixed(5)}</td>
                          <td className="text-right py-3 px-4">{order.closePrice.toFixed(5)}</td>
                          <td className={`text-right py-3 px-4 ${order.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            ${Math.abs(order.profit).toFixed(2)}
                          </td>
                          <td className="py-3 px-4">{order.openDate}</td>
                          <td className="py-3 px-4">{order.closeDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Trading;
