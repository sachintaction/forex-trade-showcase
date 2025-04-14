
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  AlertCircle,
  Info,
  Clock,
  DollarSign,
  Percent
} from 'lucide-react';

interface Market {
  symbol: string;
  bid: number;
  ask: number;
  spread: number;
}

interface OrderEntryProps {
  market: Market;
  onPlaceOrder: (order: any) => void;
}

const OrderEntry = ({ market, onPlaceOrder }: OrderEntryProps) => {
  const [orderType, setOrderType] = useState('market');
  const [orderSide, setOrderSide] = useState('buy');
  const [orderSize, setOrderSize] = useState(0.1);
  const [orderPrice, setOrderPrice] = useState<number | null>(null);
  const [stopLoss, setStopLoss] = useState<number | null>(null);
  const [takeProfit, setTakeProfit] = useState<number | null>(null);
  const [expiry, setExpiry] = useState<string>('GTC'); // Good Till Cancelled
  
  // Calculate reference values for the trade
  const calculatePipValue = () => {
    // Simplified calculation, would be more complex in real trading platform
    return (orderSize * 10).toFixed(2);
  };
  
  const calculateMarginRequired = () => {
    // Simplified margin calculation
    // In real trading, this would consider leverage, account currency, etc.
    return (orderSize * 1000).toFixed(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const order = {
      symbol: market.symbol,
      type: orderType,
      side: orderSide,
      size: orderSize,
      price: orderType === 'market' ? (orderSide === 'buy' ? market.ask : market.bid) : orderPrice,
      stopLoss,
      takeProfit,
      expiry
    };
    
    onPlaceOrder(order);
  };

  return (
    <div className="bg-card border border-border rounded-md">
      <Tabs defaultValue="new-order">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="new-order">New Order</TabsTrigger>
          <TabsTrigger value="one-click">One-Click Trading</TabsTrigger>
        </TabsList>
        
        <TabsContent value="new-order" className="p-4">
          <form onSubmit={handleSubmit}>
            <div>
              <div className="mb-4">
                <div className="flex rounded-md overflow-hidden border border-border">
                  <button 
                    type="button"
                    className={`flex-1 py-2 px-4 text-center font-medium ${orderSide === 'buy' ? 'bg-green-500 text-white' : 'hover:bg-muted'}`}
                    onClick={() => setOrderSide('buy')}
                  >
                    Buy
                  </button>
                  <button 
                    type="button"
                    className={`flex-1 py-2 px-4 text-center font-medium ${orderSide === 'sell' ? 'bg-red-500 text-white' : 'hover:bg-muted'}`}
                    onClick={() => setOrderSide('sell')}
                  >
                    Sell
                  </button>
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Order Type</label>
                <div className="flex rounded-md overflow-hidden border border-border">
                  <button 
                    type="button"
                    className={`flex-1 py-1 px-2 text-center text-sm ${orderType === 'market' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                    onClick={() => setOrderType('market')}
                  >
                    Market
                  </button>
                  <button 
                    type="button"
                    className={`flex-1 py-1 px-2 text-center text-sm ${orderType === 'limit' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                    onClick={() => setOrderType('limit')}
                  >
                    Limit
                  </button>
                  <button 
                    type="button"
                    className={`flex-1 py-1 px-2 text-center text-sm ${orderType === 'stop' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                    onClick={() => setOrderType('stop')}
                  >
                    Stop
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-1">Volume (Lots)</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      type="number" 
                      min="0.01" 
                      step="0.01" 
                      value={orderSize} 
                      onChange={(e) => setOrderSize(parseFloat(e.target.value))}
                      className="w-24"
                    />
                    <div className="flex-1">
                      <Slider 
                        value={[orderSize * 100]} 
                        min={1} 
                        max={500} 
                        step={1}
                        onValueChange={(value) => setOrderSize(value[0] / 100)}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center">
                    <DollarSign className="h-3 w-3 mr-1" />
                    <span>Pip value: ${calculatePipValue()}</span>
                  </div>
                </div>
                
                <div>
                  {orderType !== 'market' && (
                    <div className="mb-4">
                      <Label className="text-sm font-medium mb-1">
                        {orderType === 'limit' ? 'Limit Price' : 'Stop Price'}
                      </Label>
                      <Input 
                        type="number" 
                        step="0.00001" 
                        value={orderPrice || ''} 
                        onChange={(e) => setOrderPrice(e.target.value ? parseFloat(e.target.value) : null)}
                        placeholder={orderSide === 'buy' 
                          ? `Below market: ${market.ask}` 
                          : `Above market: ${market.bid}`
                        }
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label className="text-sm font-medium mb-1">Stop Loss</Label>
                  <Input 
                    type="number" 
                    step="0.00001" 
                    placeholder="Optional" 
                    value={stopLoss || ''} 
                    onChange={(e) => setStopLoss(e.target.value ? parseFloat(e.target.value) : null)}
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-1">Take Profit</Label>
                  <Input 
                    type="number" 
                    step="0.00001" 
                    placeholder="Optional" 
                    value={takeProfit || ''} 
                    onChange={(e) => setTakeProfit(e.target.value ? parseFloat(e.target.value) : null)}
                  />
                </div>
              </div>
              
              {orderType !== 'market' && (
                <div className="mt-4">
                  <Label className="text-sm font-medium mb-1">Expiry</Label>
                  <div className="flex rounded-md overflow-hidden border border-border">
                    <button 
                      type="button"
                      className={`flex-1 py-1 px-2 text-center text-sm ${expiry === 'GTC' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                      onClick={() => setExpiry('GTC')}
                    >
                      GTC
                    </button>
                    <button 
                      type="button"
                      className={`flex-1 py-1 px-2 text-center text-sm ${expiry === 'Day' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                      onClick={() => setExpiry('Day')}
                    >
                      Day
                    </button>
                    <button 
                      type="button"
                      className={`flex-1 py-1 px-2 text-center text-sm ${expiry === 'GTD' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}`}
                      onClick={() => setExpiry('GTD')}
                    >
                      GTD
                    </button>
                  </div>
                </div>
              )}
              
              <div className="mt-4 bg-muted p-3 rounded-md text-xs text-muted-foreground">
                <div className="flex items-start mb-1">
                  <Info className="h-3 w-3 mr-1 mt-0.5" />
                  <span>
                    Trading {market.symbol} with {orderSize} lot{orderSize !== 1 ? 's' : ''} requires 
                    <span className="font-semibold"> ${calculateMarginRequired()}</span> margin
                  </span>
                </div>
                <div className="flex items-start">
                  <AlertCircle className="h-3 w-3 mr-1 mt-0.5" />
                  <span>Spread is currently {market.spread} points</span>
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <Button 
                  type="submit" 
                  className={orderSide === 'buy' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}
                >
                  {orderType === 'market' 
                    ? `${orderSide === 'buy' ? 'Buy' : 'Sell'} ${market.symbol} at Market` 
                    : `Place ${orderType} order`
                  }
                </Button>
              </div>
            </div>
          </form>
        </TabsContent>
        
        <TabsContent value="one-click" className="p-4">
          <div className="flex justify-between mb-4">
            <div>
              <p className="text-sm font-medium mb-1">{market.symbol}</p>
              <div className="text-xs text-muted-foreground">Spread: {market.spread} points</div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm mr-2">Volume:</label>
              <Input 
                type="number" 
                min="0.01" 
                step="0.01" 
                value={orderSize} 
                onChange={(e) => setOrderSize(parseFloat(e.target.value))}
                className="w-20 h-8"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Button className="bg-green-500 hover:bg-green-600">
              Buy @ {market.ask.toFixed(5)}
            </Button>
            <Button className="bg-red-500 hover:bg-red-600">
              Sell @ {market.bid.toFixed(5)}
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default OrderEntry;
