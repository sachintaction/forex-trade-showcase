import { Button } from "@/components/ui/button";
import { TrendingUp, Activity, Zap, LineChart } from 'lucide-react';

const platforms = [
  {
    id: 1,
    title: "Our Trading Platform",
    description: "Enjoy a secure, smart and streamlined trading experience on our web platform and mobile app.",
    icon: TrendingUp,
  },
  {
    id: 2,
    title: "MetaTrader 4",
    description: "Automate your trading with the definitive margin FX platform. Customise with indicators, EAs and pattern-recognition software.",
    icon: Activity,
  },
  {
    id: 3,
    title: "MetaTrader 5",
    description: "An even-more powerful version of MetaTrader? Let more markets, more order types, more features be your answer.",
    icon: Activity,
  },
  {
    id: 4,
    title: "cTrader",
    description: "Trade directly through show-stopping charts with hundreds of in-built indicators and strategies.",
    icon: Zap,
  },
  {
    id: 5,
    title: "TradingView",
    description: "Replicate an institutional liquidity environment and develop advanced custom strategies.",
    icon: LineChart,
  },
];

const TradingPlatforms = () => {
  const topPlatforms = platforms.slice(0, 4);
  const bottomPlatform = platforms[4];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Find your perfect platform
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Trade the world's markets anywhere, anytime, with cutting-edge technology and customisable tools.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          {/* Top 4 platforms in 2x2 grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {topPlatforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <div 
                  key={platform.id}
                  className="bg-muted/20 rounded-2xl p-10 text-center hover:bg-muted/30 transition-all duration-300"
                >
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-background rounded-2xl shadow-md flex items-center justify-center">
                      <Icon className="w-10 h-10 text-primary" strokeWidth={2} />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">
                    {platform.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {platform.description}
                  </p>
                  <Button 
                    variant="secondary" 
                    className="bg-muted hover:bg-muted/80 text-foreground"
                  >
                    Learn more
                  </Button>
                </div>
              );
            })}
          </div>

          {/* Bottom platform - TradingView centered */}
          <div className="flex justify-center">
            <div 
              className="bg-muted/20 rounded-2xl p-10 text-center hover:bg-muted/30 transition-all duration-300 max-w-2xl w-full"
            >
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-background rounded-2xl shadow-md flex items-center justify-center">
                  <LineChart className="w-10 h-10 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                {bottomPlatform.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {bottomPlatform.description}
              </p>
              <Button 
                variant="secondary" 
                className="bg-muted hover:bg-muted/80 text-foreground"
              >
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TradingPlatforms;
