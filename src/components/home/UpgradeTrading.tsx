import { DollarSign, Zap, TrendingUp, Headphones } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: DollarSign,
    title: 'Super-tight spreads',
    description: 'Trade from 0.0pts on FX and 0.05pts on gold.',
    footnote: '2',
  },
  {
    id: 2,
    icon: Zap,
    title: 'Fast and reliable execution',
    description: 'Receive a 99.59% fill rate, with no dealer intervention.',
    footnote: '3',
  },
  {
    id: 3,
    icon: TrendingUp,
    title: 'Deep liquidity',
    description: 'Receive competitive quotes from multiple Tier 1 banks.',
    footnote: '',
  },
  {
    id: 4,
    icon: Headphones,
    title: 'Local support',
    description: 'Our Australia-based team is here to answer all your trading queries.',
    footnote: '',
  },
];

const UpgradeTrading = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Upgrade your trading
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Take your strategy to the next level with a broker who truly understands what traders need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="bg-muted/30 rounded-2xl p-8 hover:bg-muted/50 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                        {feature.title}
                        {feature.footnote && (
                          <sup className="text-sm ml-1">{feature.footnote}</sup>
                        )}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {feature.description}
                        {feature.footnote && (
                          <sup className="text-sm ml-1">{feature.footnote}</sup>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-center">
                    <div className="relative">
                      {/* Main icon badge */}
                      <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                        <Icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      
                      {/* Secondary decorative badges */}
                      {feature.id === 1 && (
                        <>
                          <div className="absolute -top-2 -right-2 w-12 h-12 rounded-lg bg-primary/80 flex items-center justify-center shadow-md">
                            <TrendingUp className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-lg bg-primary/60 flex items-center justify-center shadow-md">
                            <span className="text-primary-foreground font-bold text-xs">0.0</span>
                          </div>
                        </>
                      )}
                      
                      {feature.id === 2 && (
                        <>
                          <div className="absolute -top-2 -right-2 w-12 h-12 rounded-lg bg-primary/80 flex items-center justify-center shadow-md">
                            <Zap className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-lg bg-primary/60 flex items-center justify-center shadow-md">
                            <TrendingUp className="w-6 h-6 text-primary-foreground" />
                          </div>
                        </>
                      )}
                      
                      {feature.id === 3 && (
                        <>
                          <div className="absolute -top-2 -right-2 w-12 h-12 rounded-lg bg-primary/80 flex items-center justify-center shadow-md">
                            <DollarSign className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-lg bg-primary/60 flex items-center justify-center shadow-md">
                            <TrendingUp className="w-6 h-6 text-primary-foreground" />
                          </div>
                        </>
                      )}
                      
                      {feature.id === 4 && (
                        <>
                          <div className="absolute -top-2 -right-2 w-12 h-12 rounded-lg bg-primary/80 flex items-center justify-center shadow-md">
                            <Headphones className="w-6 h-6 text-primary-foreground" />
                          </div>
                          <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-lg bg-primary/60 flex items-center justify-center shadow-md">
                            <span className="text-primary-foreground font-bold text-xs">24/7</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Background gradient decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UpgradeTrading;
