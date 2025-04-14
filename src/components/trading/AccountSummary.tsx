
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  CreditCard,
  Download,
  Upload,
  RefreshCw,
  ArrowDown,
  PlusCircle,
  ZoomOut,
  ZoomIn,
  Percent
} from 'lucide-react';

interface AccountSummaryProps {
  accountData: {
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
  };
  onDeposit: () => void;
  onWithdraw: () => void;
  onRefresh: () => void;
}

const AccountSummary = ({
  accountData,
  onDeposit,
  onWithdraw,
  onRefresh
}: AccountSummaryProps) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <div className="text-sm font-medium">Trading Account</div>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onRefresh}>
          <RefreshCw className="h-3 w-3" />
        </Button>
      </div>
      
      <Card className="bg-muted/30">
        <CardContent className="p-3">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center">
              <Badge className="mr-2 bg-primary/20 text-primary border-0">
                {accountData.id}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {accountData.type}
              </Badge>
            </div>
            <Badge className="bg-blue-500">{accountData.leverage}</Badge>
          </div>
          
          <div className="flex flex-col gap-2 mt-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Currency</span>
              <span className="text-sm font-medium">{accountData.currency}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <div className="text-xs text-muted-foreground">Balance</div>
        <div className="text-right font-mono font-medium">${accountData.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        
        <div className="text-xs text-muted-foreground">Equity</div>
        <div className="text-right font-mono font-medium">${accountData.equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        
        <div className="text-xs text-muted-foreground">Margin Used</div>
        <div className="text-right font-mono font-medium">${accountData.marginUsed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        
        <div className="text-xs text-muted-foreground">Free Margin</div>
        <div className="text-right font-mono font-medium">${accountData.freeMargin.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
        
        <div className="text-xs text-muted-foreground">Margin Level</div>
        <div className="text-right font-mono font-medium">{accountData.marginLevel.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</div>
      </div>
      
      <div className="pt-4 border-t border-border">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-muted-foreground">Open P/L</span>
          <span className={`text-sm font-medium ${accountData.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {accountData.pnl >= 0 ? '+' : ''}{accountData.pnl.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div 
            className={`h-2 ${accountData.pnl >= 0 ? 'bg-green-500' : 'bg-red-500'}`} 
            style={{ width: `${Math.min(Math.abs(accountData.pnl) / accountData.balance * 100, 100)}%` }}
          ></div>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 text-xs h-8" 
          onClick={onDeposit}
        >
          <ArrowDown className="h-3 w-3 mr-1" />
          Deposit
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 text-xs h-8" 
          onClick={onWithdraw}
        >
          <Upload className="h-3 w-3 mr-1" />
          Withdraw
        </Button>
      </div>
    </div>
  );
};

export default AccountSummary;
