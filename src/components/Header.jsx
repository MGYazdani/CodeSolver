import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, User } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#0a0e27]/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Code2 className="h-8 w-8 text-emerald-500" />
            <span className="text-xl font-bold text-white">CodeSolver</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                location.pathname === '/' ? 'text-emerald-500' : 'text-gray-300'
              }`}
            >
              Problems
            </Link>
            <button 
              className="text-sm font-medium text-gray-300 transition-colors hover:text-emerald-500"
              onClick={() => {}}
            >
              Contest
            </button>
            <button 
              className="text-sm font-medium text-gray-300 transition-colors hover:text-emerald-500"
              onClick={() => {}}
            >
              Discuss
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 rounded-md bg-gray-800 hover:bg-gray-700 transition-colors text-white text-sm font-medium">
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;