
import { useState } from 'react';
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
                <td className="p-2 text-right">{market.bid.toFixed(4)}</td>
                <td className="p-2 text-right">{market.ask.toFixed(4)}</td>
                <td className={`p-2 text-right ${getChangeColor(market.change)}`}>
                  {market.change > 0 ? 
                    <ChevronUp className="h-3 w-3 inline mr-0.5" /> : 
                    market.change < 0 ? 
                      <ChevronDown className="h-3 w-3 inline mr-0.5" /> : null
                  }
                  {Math.abs(market.change).toFixed(2)}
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
