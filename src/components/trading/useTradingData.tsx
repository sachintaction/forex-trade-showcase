
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export interface Market {
  id: number;
  symbol: string;
  bid: number;
  ask: number;
  spread: number;
  change: number;
  changePercent: number;
}

export interface Position {
  id: number;
  symbol: string;
  type: string;
  size: number;
  openPrice: number;
  currentPrice: number;
  pips: number;
  profit: number;
  openTime: string;
  stopLoss?: number;
  takeProfit?: number;
}

export interface PendingOrder {
  id: number;
  symbol: string;
  type: string;
  size: number;
  price: number;
  currentPrice: number;
  created: string;
}

export interface AccountData {
  id: string;
  type: string;
  currency: string;
  balance: number;
  equity: number;
  marginUsed: number;
  freeMargin: number;
  marginLevel: number;
  pnl: number;
  leverage: string;
}

// Initial market data
const initialMarkets: Market[] = [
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

// Initial positions data
const initialPositions: Position[] = [
  { id: 1, symbol: 'EUR/USD', type: 'buy', size: 0.5, openPrice: 1.0870, currentPrice: 1.0894, pips: 24, profit: 120, openTime: '2023-04-10 09:23:45' },
  { id: 2, symbol: 'GBP/USD', type: 'sell', size: 0.25, openPrice: 1.2750, currentPrice: 1.2718, pips: 32, profit: 80, openTime: '2023-04-11 14:10:22' },
  { id: 3, symbol: 'USD/JPY', type: 'buy', size: 1.0, openPrice: 153.50, currentPrice: 153.87, pips: 37, profit: 370, openTime: '2023-04-12 11:05:17' },
];

// Initial pending orders data
const initialPendingOrders: PendingOrder[] = [
  { id: 1, symbol: 'AUD/USD', type: 'buy limit', size: 0.3, price: 0.6580, currentPrice: 0.6615, created: '2023-04-10 16:45:30' },
  { id: 2, symbol: 'EUR/GBP', type: 'sell stop', size: 0.2, price: 0.8520, currentPrice: 0.8568, created: '2023-04-11 10:22:15' },
];

// Initial account data
const initialAccountData: AccountData = {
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

export const useTradingData = () => {
  const [markets, setMarkets] = useState<Market[]>(initialMarkets);
  const [positions, setPositions] = useState<Position[]>(initialPositions);
  const [pendingOrders, setPendingOrders] = useState<PendingOrder[]>(initialPendingOrders);
  const [accountData, setAccountData] = useState<AccountData>(initialAccountData);
  const [activeSymbol, setActiveSymbol] = useState<Market>(markets[0]);

  // Simulate real-time market updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets(prevMarkets => 
        prevMarkets.map(market => {
          // Simulate random price changes
          const priceDelta = (Math.random() - 0.5) * 0.0010;
          const newBid = parseFloat((market.bid + priceDelta).toFixed(5));
          const newAsk = parseFloat((newBid + market.spread * 0.00001).toFixed(5));
          const newChange = parseFloat((market.change + priceDelta * 10).toFixed(2));
          const newChangePercent = parseFloat((market.changePercent + priceDelta * 10).toFixed(2));
          
          return {
            ...market,
            bid: newBid,
            ask: newAsk,
            change: newChange,
            changePercent: newChangePercent
          };
        })
      );
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Update positions based on current market prices
  useEffect(() => {
    setPositions(prevPositions => 
      prevPositions.map(position => {
        const market = markets.find(m => m.symbol === position.symbol);
        if (!market) return position;

        const currentPrice = position.type === 'buy' ? market.bid : market.ask;
        const priceDiff = position.type === 'buy' 
          ? currentPrice - position.openPrice 
          : position.openPrice - currentPrice;
        const pips = Math.round(priceDiff * 10000);
        const profit = parseFloat((pips * position.size * 10).toFixed(2));

        return {
          ...position,
          currentPrice,
          pips,
          profit
        };
      })
    );
  }, [markets]);

  // Update account data based on positions
  useEffect(() => {
    const totalPnl = positions.reduce((sum, pos) => sum + pos.profit, 0);
    const newEquity = initialAccountData.balance + totalPnl;
    const newFreeMargin = newEquity - accountData.marginUsed;
    const newMarginLevel = accountData.marginUsed > 0 
      ? parseFloat((newEquity / accountData.marginUsed * 100).toFixed(2)) 
      : accountData.marginLevel;

    setAccountData(prevData => ({
      ...prevData,
      equity: parseFloat(newEquity.toFixed(2)),
      freeMargin: parseFloat(newFreeMargin.toFixed(2)),
      marginLevel: newMarginLevel,
      pnl: parseFloat(totalPnl.toFixed(2))
    }));
  }, [positions]);

  // Update pending orders when market prices change
  useEffect(() => {
    setPendingOrders(prevOrders => 
      prevOrders.map(order => {
        const market = markets.find(m => m.symbol === order.symbol);
        if (!market) return order;

        return {
          ...order,
          currentPrice: order.type.includes('buy') ? market.ask : market.bid
        };
      })
    );

    // Check if any pending orders should be executed
    const ordersToExecute: PendingOrder[] = [];
    pendingOrders.forEach(order => {
      const market = markets.find(m => m.symbol === order.symbol);
      if (!market) return;

      const shouldExecute = 
        (order.type === 'buy limit' && market.ask <= order.price) ||
        (order.type === 'sell limit' && market.bid >= order.price) ||
        (order.type === 'buy stop' && market.ask >= order.price) ||
        (order.type === 'sell stop' && market.bid <= order.price);

      if (shouldExecute) {
        ordersToExecute.push(order);
      }
    });

    // Execute triggered orders
    if (ordersToExecute.length > 0) {
      ordersToExecute.forEach(order => {
        const orderType = order.type.includes('buy') ? 'buy' : 'sell';
        executeOrder({
          symbol: order.symbol,
          type: 'market',
          side: orderType,
          size: order.size,
          price: null,
          stopLoss: null,
          takeProfit: null
        });
      });

      // Remove executed orders
      setPendingOrders(prevOrders => 
        prevOrders.filter(order => !ordersToExecute.some(o => o.id === order.id))
      );
    }
  }, [markets]);

  // Watch for active symbol changes in market data
  useEffect(() => {
    const updatedSymbol = markets.find(m => m.id === activeSymbol.id);
    if (updatedSymbol) {
      setActiveSymbol(updatedSymbol);
    }
  }, [markets]);

  // Place a new order
  const executeOrder = (order: any) => {
    const { symbol, side, size, stopLoss, takeProfit } = order;
    const market = markets.find(m => m.symbol === symbol);
    
    if (!market) {
      toast.error(`Market ${symbol} not found`);
      return;
    }

    const executionPrice = side === 'buy' ? market.ask : market.bid;
    
    // Create a new position
    const newPosition: Position = {
      id: Date.now(),
      symbol,
      type: side,
      size,
      openPrice: executionPrice,
      currentPrice: executionPrice,
      pips: 0,
      profit: 0,
      openTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
      stopLoss,
      takeProfit
    };

    setPositions(prev => [...prev, newPosition]);
    
    // Update account
    const marginRequired = size * 1000; // Simplified margin calculation
    setAccountData(prev => ({
      ...prev,
      marginUsed: prev.marginUsed + marginRequired,
      freeMargin: prev.freeMargin - marginRequired
    }));

    toast.success(`${side.toUpperCase()} ${size} ${symbol} executed at ${executionPrice}`);
  };

  // Place a pending order
  const placePendingOrder = (order: any) => {
    const { symbol, type, side, size, price } = order;
    const market = markets.find(m => m.symbol === symbol);
    
    if (!market) {
      toast.error(`Market ${symbol} not found`);
      return;
    }

    const orderType = `${side} ${type}`;
    const newOrder: PendingOrder = {
      id: Date.now(),
      symbol,
      type: orderType,
      size,
      price,
      currentPrice: side === 'buy' ? market.ask : market.bid,
      created: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };

    setPendingOrders(prev => [...prev, newOrder]);
    toast.success(`${orderType.toUpperCase()} order placed for ${size} ${symbol} at ${price}`);
  };

  // Close a position
  const closePosition = (id: number) => {
    const position = positions.find(p => p.id === id);
    if (!position) {
      toast.error('Position not found');
      return;
    }

    const market = markets.find(m => m.symbol === position.symbol);
    if (!market) {
      toast.error(`Market ${position.symbol} not found`);
      return;
    }

    const closePrice = position.type === 'buy' ? market.bid : market.ask;
    const priceDiff = position.type === 'buy' 
      ? closePrice - position.openPrice 
      : position.openPrice - closePrice;
    const pips = Math.round(priceDiff * 10000);
    const profit = parseFloat((pips * position.size * 10).toFixed(2));

    // Update account
    const marginReleased = position.size * 1000; // Simplified margin calculation
    setAccountData(prev => ({
      ...prev,
      balance: parseFloat((prev.balance + profit).toFixed(2)),
      marginUsed: parseFloat((prev.marginUsed - marginReleased).toFixed(2)),
      freeMargin: parseFloat((prev.freeMargin + marginReleased).toFixed(2))
    }));

    // Remove position
    setPositions(prev => prev.filter(p => p.id !== id));

    toast.success(`Closed ${position.type.toUpperCase()} ${position.size} ${position.symbol} with P/L: ${profit > 0 ? '+' : ''}$${profit}`);
  };

  // Modify a position
  const modifyPosition = (updatedPosition: Position) => {
    setPositions(prev => 
      prev.map(pos => pos.id === updatedPosition.id ? updatedPosition : pos)
    );
    toast.success(`Modified position #${updatedPosition.id}`);
  };

  // Cancel a pending order
  const cancelOrder = (id: number) => {
    setPendingOrders(prev => prev.filter(order => order.id !== id));
    toast.success('Order cancelled');
  };

  // Deposit funds
  const deposit = (amount: number) => {
    setAccountData(prev => ({
      ...prev,
      balance: parseFloat((prev.balance + amount).toFixed(2)),
      equity: parseFloat((prev.equity + amount).toFixed(2)),
      freeMargin: parseFloat((prev.freeMargin + amount).toFixed(2))
    }));
    toast.success(`Deposited $${amount}`);
  };

  // Withdraw funds
  const withdraw = (amount: number) => {
    if (amount > accountData.freeMargin) {
      toast.error('Insufficient free margin');
      return;
    }

    setAccountData(prev => ({
      ...prev,
      balance: parseFloat((prev.balance - amount).toFixed(2)),
      equity: parseFloat((prev.equity - amount).toFixed(2)),
      freeMargin: parseFloat((prev.freeMargin - amount).toFixed(2))
    }));
    toast.success(`Withdrew $${amount}`);
  };

  // Refresh account data
  const refreshAccount = () => {
    // In a real app, this would fetch fresh data from the server
    toast.info('Account data refreshed');
  };

  return {
    markets,
    positions,
    pendingOrders,
    accountData,
    activeSymbol,
    setActiveSymbol,
    executeOrder,
    placePendingOrder,
    closePosition,
    modifyPosition,
    cancelOrder,
    deposit,
    withdraw,
    refreshAccount
  };
};
