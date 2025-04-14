
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TradingPlatforms = () => {
  const platforms = [
    {
      name: 'MetaTrader 4',
      description: 'The world\'s most popular trading platform, offering advanced charting, automated trading, and expert advisors.',
      image: 'https://placehold.co/400x300/0056b3/FFFFFF?text=MetaTrader+4',
      features: ['Expert Advisors', 'Advanced Charts', 'Technical Indicators', 'Mobile Trading']
    },
    {
      name: 'MetaTrader 5',
      description: 'Next-generation platform with enhanced features, improved charting capabilities, and access to more markets.',
      image: 'https://placehold.co/400x300/003b7a/FFFFFF?text=MetaTrader+5',
      features: ['Multi-Asset Trading', 'Economic Calendar', 'Advanced Timeframes', 'Depth of Market']
    },
    {
      name: 'cTrader',
      description: 'Modern platform designed for traders who value transparency, featuring advanced order types and level II pricing.',
      image: 'https://placehold.co/400x300/00c389/FFFFFF?text=cTrader',
      features: ['Level II Pricing', 'Advanced Order Types', 'One-Click Trading', 'Detachable Charts']
    },
    {
      name: 'TradingView',
      description: 'Web-based platform with powerful charting tools, social networking features, and a vast library of indicators.',
      image: 'https://placehold.co/400x300/444444/FFFFFF?text=TradingView',
      features: ['Social Trading', 'Custom Indicators', 'Multi-device Access', 'Pine Script']
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trading Platforms</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose from a range of professional trading platforms tailored to your trading style and preferences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {platforms.map((platform, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md card-hover">
              <img 
                src={platform.image} 
                alt={platform.name} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{platform.name}</h3>
                <p className="text-gray-600 mb-4">{platform.description}</p>
                
                <div className="mb-4">
                  <div className="grid grid-cols-2 gap-2">
                    {platform.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="w-2 h-2 bg-forex-accent rounded-full mr-2"></div>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Link to="#" className="text-forex-primary font-medium inline-flex items-center hover:text-forex-secondary transition-colors">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="#" className="btn-primary inline-flex items-center">
            Compare All Platforms
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TradingPlatforms;
