
import { ArrowRight, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <div className="hero-gradient text-white min-h-[600px] flex items-center">
      <div className="container mx-auto py-16 px-4 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Your No.1 Trading Provider
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl">
              With local analysis and support. Access over 1,350 instruments to trade as CFDs, including Margin FX, indices, commodities, cryptocurrencies and shares.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-secondary text-white border-white/30 hover:bg-white/10 text-lg px-8 py-6 h-auto">
                Login
              </Button>
              <Button className="bg-secondary text-white hover:bg-secondary/90 text-lg px-8 py-6 h-auto">
                Ready to trade? Apply in minutes
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <Link to="/admin" className="inline-block">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <Shield className="mr-2 h-4 w-4" /> Admin Portal
              </Button>
            </Link>
          </div>
          <div className="animate-slide-up relative hidden lg:block">
            <div className="relative w-full h-[500px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full blur-3xl"></div>
              <div className="relative z-10 bg-gradient-to-br from-blue-900/90 to-purple-900/90 rounded-3xl p-8 shadow-2xl backdrop-blur-sm border border-white/10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/20">
                    <div>
                      <div className="text-sm text-white/60">EUR/USD</div>
                      <div className="text-3xl font-bold">1.0856</div>
                    </div>
                    <div className="text-green-400 text-xl font-semibold">+0.24%</div>
                  </div>
                  
                  <div className="h-48 bg-white/5 rounded-lg flex items-center justify-center">
                    <div className="text-white/40">Trading Chart Visualization</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-6">
                      BUY
                    </Button>
                    <Button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-6">
                      SELL
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

