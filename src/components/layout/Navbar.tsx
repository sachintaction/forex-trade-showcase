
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
      name: 'Ways to trade',
      path: '#',
      dropdown: [
        { name: 'Trading accounts', path: '#' },
        { name: 'Premium clients', path: '#' },
        { name: 'Pricing', path: '#' },
        { name: 'Pro', path: '#' },
        { name: 'Active trader program', path: '#' },
        { name: 'Refer a friend', path: '#' },
        { name: 'Demo trading', path: '#' },
        { name: 'Trading hours', path: '#' },
        { name: '24-hour trading', path: '#' },
        { name: 'Maintenance schedule', path: '#' },
        { name: 'Risk management', path: '#' },
        { name: 'Funding and withdrawals', path: '#' },
        { name: 'Markets', path: '#' },
      ]
    },
    {
      name: 'Trading platforms',
      path: '#',
      dropdown: [
        { name: 'MetaTrader 4', path: '#' },
        { name: 'MetaTrader 5', path: '#' },
        { name: 'cTrader', path: '#' },
        { name: 'TradingView', path: '#' },
      ]
    },
    {
      name: 'Market analysis',
      path: '#',
      dropdown: [
        { name: 'Daily Market Analysis', path: '#' },
        { name: 'Economic Calendar', path: '#' },
        { name: 'Trading Signals', path: '#' },
      ]
    },
    {
      name: 'Learn',
      path: '#',
      dropdown: [
        { name: 'Trading Guides', path: '#' },
        { name: 'Webinars', path: '#' },
        { name: 'Tutorials', path: '#' },
        { name: 'Glossary', path: '#' },
      ]
    },
    {
      name: 'About us',
      path: '#',
      dropdown: [
        { name: 'Company', path: '#' },
        { name: 'Regulation', path: '#' },
        { name: 'Partners', path: '#' },
        { name: 'Careers', path: '#' },
        { name: 'Contact', path: '#' },
      ]
    },
  ];

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary">ForexCRM</Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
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
                  <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 w-56 mt-2 animate-fade-in border border-border z-50">
                    {item.dropdown.map((dropItem) => (
                      <Link 
                        key={dropItem.name}
                        to={dropItem.path}
                        className="block px-4 py-3 hover:bg-muted hover:text-primary transition-colors text-sm font-medium"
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
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/dashboard" className="flex items-center nav-link text-sm">
              <User className="mr-1 h-4 w-4" />
              Client Portal
            </Link>
            <Link to="/admin" className="flex items-center nav-link text-sm">
              <Shield className="mr-1 h-4 w-4" />
              Admin Portal
            </Link>
            <Link to="/auth" className="bg-foreground text-background hover:bg-foreground/90 px-6 py-2.5 rounded-md font-semibold text-sm transition-all">Login</Link>
            <Link to="/auth" className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 rounded-md font-semibold text-sm transition-all">Join now</Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 animate-fade-in border-t border-border">
            {navItems.map((item) => (
              <div key={item.name} className="py-2">
                <button 
                  className="w-full text-left px-4 py-2 font-medium flex justify-between items-center hover:text-primary transition-colors"
                  onClick={() => toggleDropdown(item.name)}
                >
                  {item.name}
                  <ChevronDown className={`h-4 w-4 transform transition-transform ${dropdownOpen === item.name ? 'rotate-180' : ''}`} />
                </button>
                
                {dropdownOpen === item.name && (
                  <div className="pl-8 py-2 space-y-1 animate-slide-up">
                    {item.dropdown.map((dropItem) => (
                      <Link 
                        key={dropItem.name}
                        to={dropItem.path}
                        className="block py-2 text-sm hover:text-primary transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 space-y-3 px-4 pt-4 border-t border-border">
              <Link to="/dashboard" className="flex items-center py-2 text-sm font-medium">
                <User className="mr-2 h-4 w-4" />
                Client Portal
              </Link>
              <Link to="/admin" className="flex items-center py-2 text-sm font-medium">
                <Shield className="mr-2 h-4 w-4" />
                Admin Portal
              </Link>
              <Link to="/auth" className="bg-foreground text-background px-6 py-3 rounded-md font-semibold text-sm block text-center">Login</Link>
              <Link to="/auth" className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold text-sm block text-center">Join now</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
