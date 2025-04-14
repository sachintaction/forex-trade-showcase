
import { ArrowRight, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <div className="hero-gradient text-white">
      <div className="container mx-auto py-20 px-4 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Trade with Confidence on Our Professional Platform
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100">
              Experience seamless forex and CFD trading with competitive spreads, fast execution, and advanced tools for traders of all levels.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="#" className="btn-accent">
                Open Live Account
              </Link>
              <Link to="#" className="bg-white bg-opacity-20 hover:bg-opacity-30 transition-colors px-6 py-3 rounded-md font-medium inline-flex items-center">
                Try Demo Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              {/* Admin Terminal Access Button */}
              <Link to="/admin" className="ml-4">
                <Button variant="outline">
                  <Shield className="mr-2 h-4 w-4" /> Admin Portal
                </Button>
              </Link>
            </div>
          </div>
          <div className="animate-slide-up">
            <div className="bg-white rounded-xl shadow-2xl p-6 text-forex-dark">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Start Trading in Minutes</h3>
                <p className="text-gray-600">Quick and secure account setup process</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-forex-primary text-white rounded-full w-8 h-8 flex items-center justify-center mr-4">1</div>
                  <div>
                    <h4 className="font-medium">Register</h4>
                    <p className="text-sm text-gray-500">Create your trading account</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-forex-primary text-white rounded-full w-8 h-8 flex items-center justify-center mr-4">2</div>
                  <div>
                    <h4 className="font-medium">Verify</h4>
                    <p className="text-sm text-gray-500">Complete KYC verification</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-forex-primary text-white rounded-full w-8 h-8 flex items-center justify-center mr-4">3</div>
                  <div>
                    <h4 className="font-medium">Fund</h4>
                    <p className="text-sm text-gray-500">Deposit funds to your account</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-forex-accent text-white rounded-full w-8 h-8 flex items-center justify-center mr-4">4</div>
                  <div>
                    <h4 className="font-medium">Trade</h4>
                    <p className="text-sm text-gray-500">Start trading on your preferred platform</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Link to="#" className="btn-primary w-full text-center block">
                  Get Started Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

