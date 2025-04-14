
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart2, 
  PanelLeft,
  PanelRight,
  ChevronUp, 
  ChevronDown,
  X,
} from 'lucide-react';

import MarketWatchList from './MarketWatchList';
import OrderEntry from './OrderEntry';
import PositionsTable from './PositionsTable';
import AccountSummary from './AccountSummary';

// Sample market data
const markets = [
  { id: 1, symbol: 'EUR/USD', bid: 1.0892, ask: 1.0894, spread: 2, change: 0.05, changePercent: 0.05 },
  { id: 2, symbol: 'GBP/USD', bid: 1.2715, ask: 1.2718, spread: 3, change: -0.12, changePercent: -0.09 },
  { id: 3, symbol: 'USD/JPY', bid: 153.84, ask: 153.87, spread: 3, change: 0.32, changePercent: 0.21 },
  { id: 4, symbol: 'USD/CHF', bid: 0.9034, ask: 0.9037, spread: 3, change: -0.02, changePercent: -0.22 },
  { id: 5, symbol: 'AUD/USD', bid: 0.6612, ask: 0.6615, spread: 3, change: 0.08, changePercent: 0.12 },
  { id: 6, symbol: 'EUR/GBP', bid: 0.8565, ask: 0.8568, spread: 3, change: 0.15, changePercent: 0.18 },
  { id: 7, symbol: 'USD/CAD', bid: 1.3642, ask: 1.3645, spread: 3, change: -0.05, changePercent: -0.04 },
  { id: 8, symbol: 'NZD/USD', bid: 0.6024, ask: 0.6027, spread: 3, change: 0.03, changePercent: 0.05 },
  { id: 9, symbol: 'EUR/JPY', bid: 167.57, ask: 167.61, spread: 4, change: 0.43, changePercent: 0.26 },
  { id: 10, symbol: 'GBP/JPY', bid: 195.62, ask: 195.67, spread: 5, change: 0.24, changePercent: 0.12 },
];

// Sample positions data
const positions = [
  { id: 1, symbol: 'EUR/USD', type: 'buy', size: 0.5, openPrice: 1.0870, currentPrice: 1.0894, pips: 24, profit: 120, openTime: '2023-04-10 09:23:45' },
  { id: 2, symbol: 'GBP/USD', type: 'sell', size: 0.25, openPrice: 1.2750, currentPrice: 1.2718, pips: 32, profit: 80, openTime: '2023-04-11 14:10:22' },
  { id: 3, symbol: 'USD/JPY', type: 'buy', size: 1.0, openPrice: 153.50, currentPrice: 153.87, pips: 37, profit: 370, openTime: '2023-04-12 11:05:17' },
];

// Sample pending orders data
const pendingOrders = [
  { id: 1, symbol: 'AUD/USD', type: 'buy limit', size: 0.3, price: 0.6580, currentPrice: 0.6615, created: '2023-04-10 16:45:30' },
  { id: 2, symbol: 'EUR/GBP', type: 'sell stop', size: 0.2, price: 0.8520, currentPrice: 0.8568, created: '2023-04-11 10:22:15' },
];

// Sample account data
const accountData = {
  id: 'MT4-12345678',
  type: 'standard',
  currency: 'USD',
  balance: 50000.00,
  equity: 50570.00,
  marginUsed: 875.00,
  freeMargin: 49695.00,
  marginLevel: 5779.43,
  pnl: 570.00,
  leverage: '1:100'
};

const TradingDashboard = () => {
  const [activeSymbol, setActiveSymbol] = useState(markets[0]);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  const [positionsData, setPositionsData] = useState(positions);
  const [pendingOrdersData, setPendingOrdersData] = useState(pendingOrders);

  const handleMarketSelect = (market: typeof markets[0]) => {
    setActiveSymbol(market);
  };

  const handlePlaceOrder = (order: any) => {
    console.log('Order placed:', order);
    // In a real app, this would send the order to a trading API
  };

  const handleClosePosition = (id: number) => {
    console.log('Closing position:', id);
    setPositionsData((prev) => prev.filter((position) => position.id !== id));
  };

  const handleModifyPosition = (position: any) => {
    console.log('Modifying position:', position);
    setPositionsData((prev) => 
      prev.map((p) => (p.id === position.id ? { ...p, ...position } : p))
    );
  };

  const handleDeposit = () => {
    console.log('Deposit funds');
    // In a real app, this would redirect to a deposit page or open a modal
  };

  const handleWithdraw = () => {
    console.log('Withdraw funds');
    // In a real app, this would redirect to a withdrawal page or open a modal
  };

  const handleRefreshAccount = () => {
    console.log('Refresh account data');
    // In a real app, this would fetch updated account information
  };

  const getChangeColor = (change: number) => {
    return change > 0 ? 'text-green-500' : change < 0 ? 'text-red-500' : 'text-gray-500';
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Main trading interface */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left panel - Market watch */}
        <div className={`bg-card border-r border-border transition-all duration-300 ${leftPanelCollapsed ? 'w-0 overflow-hidden' : 'w-64'}`}>
          <MarketWatchList 
            markets={markets} 
            activeSymbol={activeSymbol}
            onSelectMarket={handleMarketSelect}
          />
        </div>

        {/* Center panel - Charts and order entry */}
        <div className="flex-1 flex flex-col">
          {/* Symbol information bar */}
          <div className="bg-card p-2 border-b border-border flex justify-between items-center">
            <div className="flex items-center gap-2">
              {leftPanelCollapsed && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6"
                  onClick={() => setLeftPanelCollapsed(false)}
                >
                  <PanelRight className="h-3 w-3" />
                </Button>
              )}
              <div>
                <h2 className="text-lg font-bold">{activeSymbol.symbol}</h2>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">Spread: {activeSymbol.spread} pips</span>
                  <span className={getChangeColor(activeSymbol.change)}>
                    {activeSymbol.change > 0 ? <ChevronUp className="h-3 w-3 inline" /> : <ChevronDown className="h-3 w-3 inline" />}
                    {Math.abs(activeSymbol.changePercent).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Bid</div>
                <div className="text-xl font-mono font-semibold">{activeSymbol.bid.toFixed(4)}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Ask</div>
                <div className="text-xl font-mono font-semibold">{activeSymbol.ask.toFixed(4)}</div>
              </div>
            </div>
          </div>

          {/* Chart area */}
          <div className="flex-1 bg-muted flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <BarChart2 className="h-16 w-16 mx-auto mb-4 opacity-20" />
              <p>Chart module would be integrated here</p>
              <p className="text-sm">Connect to a charting library like TradingView or ChartIQ</p>
            </div>
          </div>

          {/* Order entry panel */}
          <div className="bg-card p-4 border-t border-border">
            <OrderEntry
              market={activeSymbol}
              onPlaceOrder={handlePlaceOrder}
            />
          </div>
        </div>

        {/* Right panel - Positions and account */}
        <div className={`bg-card border-l border-border transition-all duration-300 ${rightPanelCollapsed ? 'w-0 overflow-hidden' : 'w-96'}`}>
          <div className="h-full flex flex-col">
            <div className="p-2 border-b border-border flex justify-between items-center">
              <h3 className="font-medium text-sm">Account Information</h3>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6"
                onClick={() => setRightPanelCollapsed(true)}
              >
                <PanelRight className="h-3 w-3" />
              </Button>
            </div>
            
            <div className="flex-1 overflow-auto">
              <Tabs defaultValue="positions" className="w-full">
                <TabsList className="grid grid-cols-3 m-2">
                  <TabsTrigger value="positions">Positions</TabsTrigger>
                  <TabsTrigger value="orders">Orders</TabsTrigger>
                  <TabsTrigger value="account">Account</TabsTrigger>
                </TabsList>
                
                <TabsContent value="positions" className="m-0">
                  <PositionsTable 
                    positions={positionsData}
                    onClosePosition={handleClosePosition}
                    onModifyPosition={handleModifyPosition}
                  />
                </TabsContent>
                
                <TabsContent value="orders" className="m-0">
                  {pendingOrdersData.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="sticky top-0 bg-card">
                          <tr className="border-b border-border">
                            <th className="text-left p-2 font-medium">Symbol</th>
                            <th className="text-center p-2 font-medium">Type</th>
                            <th className="text-right p-2 font-medium">Size</th>
                            <th className="text-right p-2 font-medium">Price</th>
                            <th className="text-center p-2 font-medium"></th>
                          </tr>
                        </thead>
                        <tbody>
                          {pendingOrdersData.map((order) => (
                            <tr key={order.id} className="border-b border-border hover:bg-muted/50">
                              <td className="p-2">{order.symbol}</td>
                              <td className="p-2 text-center">
                                <Badge variant="outline" className="capitalize">
                                  {order.type}
                                </Badge>
                              </td>
                              <td className="p-2 text-right">{order.size.toFixed(2)}</td>
                              <td className="p-2 text-right">{order.price.toFixed(4)}</td>
                              <td className="p-2 text-center">
                                <Button variant="ghost" size="icon" className="h-6 w-6">
                                  <X className="h-3 w-3" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-4 text-center text-muted-foreground">
                      No pending orders
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="account" className="m-0 p-4">
                  <AccountSummary 
                    accountData={accountData}
                    onDeposit={handleDeposit}
                    onWithdraw={handleWithdraw}
                    onRefresh={handleRefreshAccount}
                  />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
        
        {/* Collapsed panel controls */}
        {rightPanelCollapsed && (
          <Button 
            variant="outline" 
            size="icon" 
            className="absolute right-4 top-20 h-8 w-8 border border-border"
            onClick={() => setRightPanelCollapsed(false)}
          >
            <PanelLeft className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default TradingDashboard;
