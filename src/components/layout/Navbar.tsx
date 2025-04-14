
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, User, BarChart, Shield } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const toggleDropdown = (name: string) => {
    if (dropdownOpen === name) {
      setDropdownOpen(null);
    } else {
      setDropdownOpen(name);
    }
  };

  const navItems = [
    {
      name: 'Trading',
      path: '#',
      dropdown: [
        { name: 'Forex Trading', path: '#' },
        { name: 'CFD Trading', path: '#' },
        { name: 'Commodities', path: '#' },
        { name: 'Indices', path: '#' },
      ]
    },
    {
      name: 'Platforms',
      path: '#',
      dropdown: [
        { name: 'MetaTrader 4', path: '#' },
        { name: 'MetaTrader 5', path: '#' },
        { name: 'cTrader', path: '#' },
        { name: 'TradingView', path: '#' },
      ]
    },
    {
      name: 'Education',
      path: '#',
      dropdown: [
        { name: 'Trading Guides', path: '#' },
        { name: 'Webinars', path: '#' },
        { name: 'Economic Calendar', path: '#' },
        { name: 'Market Analysis', path: '#' },
      ]
    },
    {
      name: 'About',
      path: '#',
      dropdown: [
        { name: 'Company', path: '#' },
        { name: 'Regulation', path: '#' },
        { name: 'Partners', path: '#' },
        { name: 'Careers', path: '#' },
      ]
    },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-forex-primary">ForexCRM</Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <button 
                  className={`nav-link flex items-center ${isActive(item.path) ? 'nav-link-active' : ''}`}
                  onClick={() => toggleDropdown(item.name)}
                >
                  {item.name}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                
                {dropdownOpen === item.name && (
                  <div className="absolute top-full left-0 bg-white shadow-lg rounded-md py-2 w-48 animate-fade-in">
                    {item.dropdown.map((dropItem) => (
                      <Link 
                        key={dropItem.name}
                        to={dropItem.path}
                        className="block px-4 py-2 hover:bg-forex-light hover:text-forex-primary"
                        onClick={() => setDropdownOpen(null)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/dashboard" className="flex items-center nav-link">
              <User className="mr-1 h-4 w-4" />
              Client Portal
            </Link>
            <Link to="/admin" className="flex items-center nav-link">
              <Shield className="mr-1 h-4 w-4" />
              Admin Portal
            </Link>
            <Link to="#" className="btn-primary">Open Account</Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-forex-dark">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            {navItems.map((item) => (
              <div key={item.name} className="py-2">
                <button 
                  className="w-full text-left px-4 py-2 font-medium flex justify-between items-center"
                  onClick={() => toggleDropdown(item.name)}
                >
                  {item.name}
                  <ChevronDown className={`h-4 w-4 transform ${dropdownOpen === item.name ? 'rotate-180' : ''}`} />
                </button>
                
                {dropdownOpen === item.name && (
                  <div className="pl-8 py-2 space-y-2 animate-slide-up">
                    {item.dropdown.map((dropItem) => (
                      <Link 
                        key={dropItem.name}
                        to={dropItem.path}
                        className="block py-1"
                        onClick={() => setIsOpen(false)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 space-y-2 px-4">
              <Link to="/dashboard" className="flex items-center py-2">
                <User className="mr-2 h-4 w-4" />
                Client Portal
              </Link>
              <Link to="/admin" className="flex items-center py-2">
                <Shield className="mr-2 h-4 w-4" />
                Admin Portal
              </Link>
              <Link to="#" className="btn-primary block text-center">Open Account</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
