import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogIn, ShoppingCart, LogOut } from 'lucide-react';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsAuthOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-white/80 dark:bg-[#0f1115]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 transition-all">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src="/kalceria-logo.png" alt="Kalceria" className="h-10 w-auto" />
          </Link>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-kalceria-purple transition-colors">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-kalceria-pink text-white text-xs font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {isLoggedIn ? (
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <LogOut size={20} />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            ) : (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full font-medium text-white bg-gradient-to-r from-kalceria-purple to-kalceria-pink hover:opacity-90 transition-opacity shadow-lg shadow-kalceria-purple/20"
              >
                <LogIn size={20} />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
