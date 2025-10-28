
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  const benefits = [
    'Competitive spreads from 0.0 pips',
    'Ultra-fast execution with no requotes',
    'Advanced trading tools and analytics',
    'Multi-level account management',
    'Dedicated 24/7 customer support',
    'Free demo account to practice strategies'
  ];

  return (
    <section className="py-20 hero-gradient text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Trading with ForexCRM?</h2>
            <p className="text-lg mb-8 text-white/90">
              Join thousands of traders worldwide who trust our platform for their trading needs. Open an account in minutes and start trading today.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="text-green-400 mr-3 h-5 w-5 flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="#" className="bg-white text-primary hover:bg-white/90 transition-colors px-8 py-3 rounded-md font-semibold inline-flex items-center justify-center">
                Open Live Account
              </Link>
              <Link to="#" className="bg-white/10 hover:bg-white/20 transition-colors px-8 py-3 rounded-md font-semibold inline-flex items-center justify-center border border-white/30">
                Try Demo Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
          
          <div className="lg:pl-12">
            <div className="bg-card rounded-xl shadow-xl p-8 text-foreground max-w-md mx-auto border border-border">
              <h3 className="text-2xl font-bold mb-6 text-center">Create Your Account</h3>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Country</label>
                  <select className="w-full px-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background">
                    <option value="">Select Your Country</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="ca">Canada</option>
                    <option value="au">Australia</option>
                    <option value="sg">Singapore</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Create Account
                  </button>
                </div>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By creating an account, you agree to our Terms & Conditions and Privacy Policy. You also acknowledge the risks involved in trading.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
