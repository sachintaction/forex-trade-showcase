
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
import { useTradingData } from './useTradingData';
import MarketWatchList from './MarketWatchList';
import OrderEntry from './OrderEntry';
import PositionsTable from './PositionsTable';
import AccountSummary from './AccountSummary';
import { toast } from 'sonner';

const TradingDashboard = () => {
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  
  const {
    markets,
    positions,
    pendingOrders,
    accountData,
    activeSymbol,
    setActiveSymbol,
    executeOrder,
    closePosition,
    modifyPosition,
    cancelOrder,
    deposit,
    withdraw,
    refreshAccount
  } = useTradingData();

  const handleMarketSelect = (market: typeof markets[0]) => {
    setActiveSymbol(market);
  };

  const handlePlaceOrder = (order: any) => {
    executeOrder(order);
  };

  const handleDeposit = () => {
    // In a real app, this would open a deposit modal
    const amount = 1000;
    deposit(amount);
    toast.success(`Deposited $${amount}`);
  };

  const handleWithdraw = () => {
    // In a real app, this would open a withdrawal modal
    const amount = 500;
    withdraw(amount);
    toast.success(`Withdrew $${amount}`);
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
                    positions={positions}
                    onClosePosition={closePosition}
                    onModifyPosition={modifyPosition}
                  />
                </TabsContent>
                
                <TabsContent value="orders" className="m-0">
                  {pendingOrders.length > 0 ? (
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
                          {pendingOrders.map((order) => (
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
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-6 w-6"
                                  onClick={() => cancelOrder(order.id)}
                                >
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
                    onRefresh={refreshAccount}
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
