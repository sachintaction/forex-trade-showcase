import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

interface Instrument {
  id: string;
  name: string;
  symbol: string;
  icon: string;
  bid: number;
  ask: number;
  spread: number;
  category: string;
}

const instruments: Instrument[] = [
  { id: '1', name: 'Gold', symbol: '(XAUUSD)', icon: '🪙', bid: 3904.55, ask: 3904.75, spread: 0.2, category: 'commodities' },
  { id: '2', name: 'Bitcoin', symbol: '', icon: '₿', bid: 114473.59, ask: 114488.59, spread: 15, category: 'commodities' },
  { id: '3', name: 'AUDUSD', symbol: '', icon: '🇦🇺', bid: 0.65563, ask: 0.65564, spread: 0.1, category: 'fx' },
  { id: '4', name: 'EURUSD', symbol: '', icon: '🇪🇺', bid: 1.1657, ask: 1.1657, spread: 0, category: 'fx' },
  { id: '5', name: 'AUS200', symbol: '', icon: '🇦🇺', bid: 9012.4, ask: 9014.2, spread: 1.8, category: 'indices' },
  { id: '6', name: 'NAS100', symbol: '', icon: '🇺🇸', bid: 25848.2, ask: 25849.2, spread: 1, category: 'indices' },
  { id: '7', name: 'GBPUSD', symbol: '', icon: '🇬🇧', bid: 1.3245, ask: 1.3246, spread: 0.1, category: 'fx' },
  { id: '8', name: 'Oil', symbol: '(WTI)', icon: '🛢️', bid: 72.45, ask: 72.47, spread: 0.2, category: 'commodities' },
  { id: '9', name: 'Apple', symbol: '', icon: '🍎', bid: 195.32, ask: 195.34, spread: 0.02, category: 'shares' },
  { id: '10', name: 'SPY', symbol: '', icon: '📊', bid: 542.15, ask: 542.18, spread: 0.03, category: 'etfs' },
];

const TradingInstruments = () => {
  const [activeTab, setActiveTab] = useState('popular');

  const getFilteredInstruments = (category: string) => {
    if (category === 'popular') return instruments.slice(0, 6);
    if (category === 'shares') return instruments.filter(i => i.category === 'shares');
    if (category === 'etfs') return instruments.filter(i => i.category === 'etfs');
    return instruments.filter(i => i.category === category);
  };

  const filteredInstruments = getFilteredInstruments(activeTab);

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-8 bg-muted/50 h-12">
            <TabsTrigger value="popular" className="px-6 data-[state=active]:bg-foreground data-[state=active]:text-background">
              Popular
            </TabsTrigger>
            <TabsTrigger value="fx" className="px-6 data-[state=active]:bg-muted data-[state=active]:text-foreground">
              FX
            </TabsTrigger>
            <TabsTrigger value="commodities" className="px-6 data-[state=active]:bg-muted data-[state=active]:text-foreground">
              Commodities
            </TabsTrigger>
            <TabsTrigger value="indices" className="px-6 data-[state=active]:bg-muted data-[state=active]:text-foreground">
              Indices
            </TabsTrigger>
            <TabsTrigger value="shares" className="px-6 data-[state=active]:bg-muted data-[state=active]:text-foreground">
              24 Hr Shares
            </TabsTrigger>
            <TabsTrigger value="etfs" className="px-6 data-[state=active]:bg-muted data-[state=active]:text-foreground">
              ETFs
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="bg-background rounded-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-4 px-6 text-sm font-medium text-muted-foreground">Instrument</th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">Bid</th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">Ask</th>
                    <th className="text-right py-4 px-6 text-sm font-medium text-muted-foreground">Spread</th>
                    <th className="py-4 px-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInstruments.map((instrument) => (
                    <tr key={instrument.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{instrument.icon}</span>
                          <div>
                            <div className="font-medium text-foreground">{instrument.name}</div>
                            {instrument.symbol && (
                              <div className="text-sm text-muted-foreground">{instrument.symbol}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="text-right py-4 px-6 text-foreground font-medium">
                        {instrument.bid.toFixed(instrument.bid > 100 ? 2 : 5)}
                      </td>
                      <td className="text-right py-4 px-6 text-foreground font-medium">
                        {instrument.ask.toFixed(instrument.ask > 100 ? 2 : 5)}
                      </td>
                      <td className="text-right py-4 px-6 text-muted-foreground">
                        {instrument.spread}
                      </td>
                      <td className="py-4 px-6">
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 font-medium">
                          Trade
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="py-4 px-6 text-xs text-muted-foreground bg-muted/10 border-t border-border">
                Live prices are indicative only. Check your platform for the most up to date prices. Powered by Pepperstone Group Limited
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default TradingInstruments;
