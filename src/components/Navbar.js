// src/components/Navbar.js
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/weather', label: 'Weather' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          
          {/* Brand Logo */}
          <Link 
            to="/" 
            className="flex items-center group transition-transform hover:scale-105"
            aria-label="Home"
          >
            <span className="text-lg sm:text-xl md:text-2xl font-black tracking-tighter text-white">
              SKY.IO
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs lg:text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all ${
                  isActive(link.to)
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Live Status Indicator */}
            <div className="flex items-center gap-2 px-2 py-1 bg-white/10 rounded-full backdrop-blur-sm ml-2">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-[8px] sm:text-[9px] font-mono tracking-wider text-white/70">LIVE</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay Container */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Semantic backdrop button fixes Lighthouse interaction warnings */}
        <button 
          type="button"
          className="absolute inset-0 w-full h-full bg-black/70 backdrop-blur-md cursor-default outline-none" 
          onClick={() => setIsOpen(false)}
          tabIndex={isOpen ? 0 : -1}
          aria-label="Close menu backdrop"
        />
        
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl transform transition-transform duration-300 ease-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col p-6 pt-20 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
                className={`py-4 px-4 text-center font-semibold transition-all rounded-lg touch-manipulation min-h-[48px] flex items-center justify-center ${
                  isActive(link.to)
                    ? 'bg-white/20 text-white border-l-4 border-white'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="border-t border-white/10 my-4 pt-4">
              <div className="flex items-center justify-between text-white/40 text-xs px-4 py-2">
                <span>System Status</span>
                <span className="text-green-400">● Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}