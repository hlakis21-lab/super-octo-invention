import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Lookbook', path: '/lookbook' },
    { name: 'Shop All', path: '/shop' },
    { name: 'Clothing', path: '/clothing' },
    { name: 'Home Decor', path: '/decor' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-creamy-base/95 backdrop-blur-md border-b border-hearth-warmth/10 px-4 py-1 sticky top-0 z-50 transition-all duration-300 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-charcoal-comfort hover:text-hearth-warmth transition-colors"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <Link to="/" className="flex items-center group">
          <img
            src="/assets/logo-primary-horizontal.png"
            alt="Charm & Hearth"
            className="h-16 md:h-20 object-contain transform group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 font-nunito font-bold text-charcoal-comfort/70">
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`relative py-2 hover:text-hearth-warmth transition-colors tracking-wide ${isActive(link.path) ? 'text-hearth-warmth' : ''}`}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-hearth-warmth rounded-full transform scale-x-100 transition-transform duration-300"></span>
              )}
            </Link>
          ))}
        </div>

        <div className="flex gap-2 items-center">
          <button className="p-2 text-charcoal-comfort/60 hover:text-hearth-warmth transition-colors" aria-label="Search">
            <Search size={22} />
          </button>
          <Link to="/cart" className="p-2 text-charcoal-comfort/60 hover:text-hearth-warmth relative group" aria-label="View shopping bag">
            <ShoppingBag size={22} className="group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-hearth-warmth text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-md transform translate-x-1 -translate-y-1 animate-in zoom-in duration-300">
                {cartCount}
                </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 bg-charcoal-comfort/40 backdrop-blur-sm z-[100] transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
        <div 
          className={`fixed inset-y-0 left-0 w-72 bg-white shadow-2xl p-8 transform transition-transform duration-500 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-playfair font-bold text-2xl text-charcoal-comfort text-hearth-warmth">Menu</h2>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 text-charcoal-comfort/40 hover:text-hearth-warmth transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex flex-col gap-6">
            {navLinks.map(link => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-xl font-nunito font-bold border-b border-charcoal-comfort/5 pb-4 ${isActive(link.path) ? 'text-hearth-warmth' : 'text-charcoal-comfort/60'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="mt-auto absolute bottom-8 left-8 right-8">
            <div className="p-6 bg-creamy-base rounded-card border border-hearth-warmth/10">
                <p className="font-inter text-xs text-charcoal-comfort/60 mb-2">Member early access is live.</p>
                <button className="w-full bg-charcoal-comfort text-white font-nunito font-bold py-3 rounded-button text-sm">
                    Join the Club
                </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
