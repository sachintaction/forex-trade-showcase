
import { Shield, Zap, BarChart4, Users, Globe, BadgeCheck } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Shield className="h-10 w-10 text-forex-primary" />,
      title: 'Secure Trading Environment',
      description: 'Advanced encryption and security protocols to keep your funds and personal information safe.'
    },
    {
      icon: <Zap className="h-10 w-10 text-forex-primary" />,
      title: 'Lightning-Fast Execution',
      description: 'Experience ultra-low latency and rapid order execution for precise trading.'
    },
    {
      icon: <BarChart4 className="h-10 w-10 text-forex-primary" />,
      title: 'Advanced Analytics',
      description: 'Comprehensive market analysis tools to help you make informed trading decisions.'
    },
    {
      icon: <Users className="h-10 w-10 text-forex-primary" />,
      title: 'Dedicated Support',
      description: '24/7 multilingual support team ready to assist you with any queries or issues.'
    },
    {
      icon: <Globe className="h-10 w-10 text-forex-primary" />,
      title: 'Global Market Access',
      description: 'Trade on forex, indices, commodities, and cryptocurrencies from a single platform.'
    },
    {
      icon: <BadgeCheck className="h-10 w-10 text-forex-primary" />,
      title: 'Regulatory Compliance',
      description: 'Fully regulated broker adhering to international financial standards and practices.'
    }
  ];

  return (
    <section className="py-20 bg-forex-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose ForexCRM</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with exceptional service to provide you with the best trading experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg p-8 shadow-md card-hover"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
