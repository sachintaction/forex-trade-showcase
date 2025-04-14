
import { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import {
  X,
  Edit,
  Clock,
  ArrowUpDown,
  ChevronsUpDown,
  ChevronDown,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Position {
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

interface PositionsTableProps {
  positions: Position[];
  onClosePosition: (id: number) => void;
  onModifyPosition: (position: Position) => void;
}

const PositionsTable = ({ 
  positions, 
  onClosePosition, 
  onModifyPosition 
}: PositionsTableProps) => {
  const [editingPosition, setEditingPosition] = useState<number | null>(null);
  const [editStopLoss, setEditStopLoss] = useState<number | null>(null);
  const [editTakeProfit, setEditTakeProfit] = useState<number | null>(null);
  
  const handleStartEdit = (position: Position) => {
    setEditingPosition(position.id);
    setEditStopLoss(position.stopLoss || null);
    setEditTakeProfit(position.takeProfit || null);
  };
  
  const handleSaveEdit = (position: Position) => {
    onModifyPosition({
      ...position,
      stopLoss: editStopLoss,
      takeProfit: editTakeProfit
    });
    setEditingPosition(null);
  };
  
  const cancelEdit = () => {
    setEditingPosition(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead className="sticky top-0 bg-card z-10">
          <tr className="border-b border-border">
            <th className="text-left p-2 font-medium">Symbol</th>
            <th className="text-center p-2 font-medium">Type</th>
            <th className="text-right p-2 font-medium">Size</th>
            <th className="text-right p-2 font-medium">Open Price</th>
            <th className="text-right p-2 font-medium">Current</th>
            <th className="text-right p-2 font-medium">SL/TP</th>
            <th className="text-right p-2 font-medium">P/L (Pips)</th>
            <th className="text-center p-2 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {positions.length > 0 ? (
            positions.map((position) => (
              <tr key={position.id} className="border-b border-border hover:bg-muted/50">
                <td className="p-2">{position.symbol}</td>
                <td className="p-2 text-center">
                  <Badge className={position.type === 'buy' ? 'bg-green-500' : 'bg-red-500'}>
                    {position.type.toUpperCase()}
                  </Badge>
                </td>
                <td className="p-2 text-right">{position.size.toFixed(2)}</td>
                <td className="p-2 text-right">{position.openPrice.toFixed(5)}</td>
                <td className="p-2 text-right">{position.currentPrice.toFixed(5)}</td>
                <td className="p-2 text-right">
                  {editingPosition === position.id ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-1">
                        <span className="text-xs">SL:</span>
                        <Input 
                          type="number" 
                          step="0.00001" 
                          value={editStopLoss || ''} 
                          onChange={(e) => setEditStopLoss(e.target.value ? parseFloat(e.target.value) : null)}
                          className="h-6 text-xs w-20"
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs">TP:</span>
                        <Input 
                          type="number" 
                          step="0.00001" 
                          value={editTakeProfit || ''} 
                          onChange={(e) => setEditTakeProfit(e.target.value ? parseFloat(e.target.value) : null)}
                          className="h-6 text-xs w-20"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      {position.stopLoss && <div>SL: {position.stopLoss.toFixed(5)}</div>}
                      {position.takeProfit && <div>TP: {position.takeProfit.toFixed(5)}</div>}
                      {!position.stopLoss && !position.takeProfit && <span className="text-muted-foreground">-</span>}
                    </div>
                  )}
                </td>
                <td className={`p-2 text-right ${position.profit > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  ${position.profit.toFixed(2)}
                  <span className="text-xs ml-1">({position.pips})</span>
                </td>
                <td className="p-2 text-center">
                  {editingPosition === position.id ? (
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-6 w-6"
                        onClick={() => handleSaveEdit(position)}
                      >
                        <div className="h-3 w-3">✓</div>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-6 w-6"
                        onClick={cancelEdit}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-6 w-6"
                        onClick={() => handleStartEdit(position)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="icon" className="h-6 w-6">
                            <ChevronDown className="h-3 w-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Position Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => onClosePosition(position.id)}>
                            Close Position
                          </DropdownMenuItem>
                          <DropdownMenuItem>Modify Stop Loss</DropdownMenuItem>
                          <DropdownMenuItem>Modify Take Profit</DropdownMenuItem>
                          <DropdownMenuItem>Add Trailing Stop</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="p-4 text-center text-muted-foreground">
                No open positions
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PositionsTable;
