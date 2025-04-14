
import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  RefreshCw, 
  Search, 
  ChevronUp, 
  ChevronDown,
  Star,
  Filter
} from 'lucide-react';

interface Market {
  id: number;
  symbol: string;
  bid: number;
  ask: number;
  spread: number;
  change: number;
  changePercent: number;
}

interface MarketWatchListProps {
  markets: Market[];
  activeSymbol?: Market;
  onSelectMarket: (market: Market) => void;
}

const MarketWatchList = ({ 
  markets, 
  activeSymbol, 
  onSelectMarket 
}: MarketWatchListProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [prevPrices, setPrevPrices] = useState<{[key: number]: {bid: number, ask: number}}>({});
  const priceFlashTimeouts = useRef<{[key: number]: NodeJS.Timeout}>({});
  const [priceDiffs, setPriceDiffs] = useState<{[key: number]: {bid: string, ask: string}}>({});
  
  // Store previous prices for flash effect
  useEffect(() => {
    const newPrevPrices: {[key: number]: {bid: number, ask: number}} = {};
    const newPriceDiffs: {[key: number]: {bid: string, ask: string}} = {};
    
    markets.forEach(market => {
      if (prevPrices[market.id]) {
        // Determine if price has changed
        if (market.bid !== prevPrices[market.id].bid) {
          newPriceDiffs[market.id] = {
            ...newPriceDiffs[market.id],
            bid: market.bid > prevPrices[market.id].bid ? 'up' : 'down'
          };
          
          // Clear any existing timeout for this price
          if (priceFlashTimeouts.current[market.id]) {
            clearTimeout(priceFlashTimeouts.current[market.id]);
          }
          
          // Set timeout to clear flash effect
          priceFlashTimeouts.current[market.id] = setTimeout(() => {
            setPriceDiffs(prev => {
              const updated = {...prev};
              if (updated[market.id]) {
                delete updated[market.id].bid;
                if (!updated[market.id].ask) {
                  delete updated[market.id];
                }
              }
              return updated;
            });
          }, 1000);
        }
        
        if (market.ask !== prevPrices[market.id].ask) {
          newPriceDiffs[market.id] = {
            ...newPriceDiffs[market.id],
            ask: market.ask > prevPrices[market.id].ask ? 'up' : 'down'
          };
          
          // Clear any existing timeout
          if (priceFlashTimeouts.current[market.id + 1000]) { // Use different ID for ask timeouts
            clearTimeout(priceFlashTimeouts.current[market.id + 1000]);
          }
          
          // Set timeout to clear flash effect
          priceFlashTimeouts.current[market.id + 1000] = setTimeout(() => {
            setPriceDiffs(prev => {
              const updated = {...prev};
              if (updated[market.id]) {
                delete updated[market.id].ask;
                if (!updated[market.id].bid) {
                  delete updated[market.id];
                }
              }
              return updated;
            });
          }, 1000);
        }
      }
      
      newPrevPrices[market.id] = { bid: market.bid, ask: market.ask };
    });
    
    setPrevPrices(newPrevPrices);
    
    // Only update diffs with new values
    setPriceDiffs(prev => {
      const updated = {...prev};
      Object.keys(newPriceDiffs).forEach(id => {
        const numId = parseInt(id);
        updated[numId] = {
          ...updated[numId],
          ...newPriceDiffs[numId]
        };
      });
      return updated;
    });
    
    // Cleanup timeouts on unmount
    return () => {
      Object.values(priceFlashTimeouts.current).forEach(timeout => {
        clearTimeout(timeout);
      });
    };
  }, [markets]);
  
  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };
  
  const filteredMarkets = markets.filter(market => {
    const matchesSearch = market.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavoriteFilter = !showFavoritesOnly || favorites.includes(market.id);
    return matchesSearch && matchesFavoriteFilter;
  });
  
  const getChangeColor = (change: number) => {
    return change > 0 ? 'text-green-500' : change < 0 ? 'text-red-500' : 'text-gray-500';
  };
  
  const getPriceFlashClass = (marketId: number, type: 'bid' | 'ask') => {
    if (!priceDiffs[marketId] || !priceDiffs[marketId][type]) return '';
    return priceDiffs[marketId][type] === 'up' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900';
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-2 border-b border-border">
        <div className="relative mb-2">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search symbols..."
            className="pl-8 h-8 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            size="sm"
            className={`text-xs px-2 ${showFavoritesOnly ? 'bg-muted' : ''}`}
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          >
            <Star className="h-3 w-3 mr-1" />
            Favorites
          </Button>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Filter className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <RefreshCw className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-card z-10">
            <tr className="border-b border-border">
              <th className="text-left p-2 font-medium">Symbol</th>
              <th className="text-right p-2 font-medium">Bid</th>
              <th className="text-right p-2 font-medium">Ask</th>
              <th className="text-right p-2 font-medium">Change</th>
            </tr>
          </thead>
          <tbody>
            {filteredMarkets.map((market) => (
              <tr 
                key={market.id} 
                className={`border-b border-border hover:bg-muted/50 cursor-pointer transition-colors ${activeSymbol?.id === market.id ? 'bg-muted' : ''}`}
                onClick={() => onSelectMarket(market)}
              >
                <td className="p-2 flex items-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 mr-1"
                    onClick={(e) => toggleFavorite(market.id, e)}
                  >
                    <Star className={`h-3 w-3 ${favorites.includes(market.id) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                  </Button>
                  {market.symbol}
                </td>
                <td className={`p-2 text-right transition-colors ${getPriceFlashClass(market.id, 'bid')}`}>
                  {market.bid.toFixed(5)}
                </td>
                <td className={`p-2 text-right transition-colors ${getPriceFlashClass(market.id, 'ask')}`}>
                  {market.ask.toFixed(5)}
                </td>
                <td className={`p-2 text-right ${getChangeColor(market.change)}`}>
                  {market.change > 0 ? 
                    <ChevronUp className="h-3 w-3 inline mr-0.5" /> : 
                    market.change < 0 ? 
                      <ChevronDown className="h-3 w-3 inline mr-0.5" /> : null
                  }
                  {Math.abs(market.change).toFixed(3)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketWatchList;
