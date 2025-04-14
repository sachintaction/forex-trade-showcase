
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-forex-secondary text-white pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">ForexCRM</h4>
            <p className="mb-4 text-gray-300">
              A professional forex trading platform with advanced CRM capabilities for traders and brokers worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-forex-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-forex-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-forex-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-forex-accent transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Trading</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Forex Trading</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">CFD Trading</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Commodities</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Indices</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Cryptocurrencies</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Trading Conditions</Link></li>
            </ul>
          </div>
          
          {/* More Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Regulation</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Partners</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Media</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-forex-accent flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">123 Trading Street, Financial District, New York, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-forex-accent" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-forex-accent" />
                <span className="text-gray-300">support@forexcrm.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-700 my-8" />
        
        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ForexCRM. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center space-x-4 text-sm">
            <Link to="#" className="text-gray-400 hover:text-white transition-colors mb-2 md:mb-0">Terms & Conditions</Link>
            <Link to="#" className="text-gray-400 hover:text-white transition-colors mb-2 md:mb-0">Privacy Policy</Link>
            <Link to="#" className="text-gray-400 hover:text-white transition-colors mb-2 md:mb-0">Risk Disclosure</Link>
            <Link to="#" className="text-gray-400 hover:text-white transition-colors mb-2 md:mb-0">Cookie Policy</Link>
          </div>
        </div>
        
        <div className="mt-8 text-xs text-gray-500 text-center">
          <p>Risk Warning: Trading foreign exchange on margin carries a high level of risk and may not be suitable for all investors. The high degree of leverage can work against you as well as for you. Before deciding to trade foreign exchange, you should carefully consider your investment objectives, level of experience, and risk appetite. The possibility exists that you could sustain a loss of some or all of your initial investment and, therefore, you should not invest money that you cannot afford to lose.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
