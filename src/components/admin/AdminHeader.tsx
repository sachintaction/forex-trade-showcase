
import { Bell, Moon, Search, Sun, User } from 'lucide-react';
import { useState, useEffect } from 'react';

const AdminHeader = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check if user prefers dark mode
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between py-4 px-6">
        <div className="flex items-center">
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Admin Terminal</h1>
        </div>
        
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded-lg w-72">
          <Search className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          <input 
            className="ml-2 bg-transparent border-none focus:outline-none focus:ring-0 w-full text-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400" 
            placeholder="Search clients, transactions..." 
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            ) : (
              <Moon className="h-5 w-5 text-gray-600" />
            )}
          </button>
          
          <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 relative">
            <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="flex items-center">
            <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
              <User className="h-4 w-4" />
            </div>
            <span className="hidden md:block ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
