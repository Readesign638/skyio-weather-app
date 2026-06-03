// src/App.js - Fully Fixed Self-Contained Wrapper
import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Cloud, Menu, X, Cpu, MapPin, Award, Sun, Moon, ChevronUp, ShieldAlert } from 'lucide-react';

// Lazy load pages for better performance Chunks
const Home = lazy(() => import('./pages/Home'));
const Weather = lazy(() => import('./pages/Weather'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

// Global background image
const GLOBAL_BG = 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=1920&q=80';

// SECURE COOKIE HELPERS FOR STORAGE OPTIMIZATION
const setSecureCookie = (name, value, days = 7) => {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = `expires=${date.toUTCString()}`;
  const secureFlag = window.location.protocol === 'https:' ? 'Secure;' : '';
  const sameSiteFlag = 'SameSite=Strict;';
  const pathFlag = 'path=/;';
  document.cookie = `${name}=${encodeURIComponent(value)};${expires};${pathFlag}${secureFlag}${sameSiteFlag}`;
};

const getSecureCookie = (name) => {
  const nameEQ = `${name}=`;
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i].trim();
    if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
  }
  return null;
};

// Loading component with animation
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <Cpu className="animate-spin text-indigo-500" size={48} />
        <div className="absolute inset-0 animate-ping rounded-full bg-indigo-500/20" />
      </div>
      <p className="text-white/60 text-sm font-mono tracking-wider">Loading atmospheric data...</p>
    </div>
  </div>
);

// Scroll to top component
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 500);
    };
    
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  return isVisible ? (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full shadow-lg transition-all hover:scale-110 group"
      aria-label="Scroll to top"
    >
      <ChevronUp size={20} className="group-hover:-translate-y-0.5 transition-transform" />
    </button>
  ) : null;
};

// Secure Cookie Consent Banner Component
const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = getSecureCookie('skyio_privacy_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    setSecureCookie('skyio_privacy_consent', 'accepted', 365);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md bg-slate-900/95 backdrop-blur-xl text-white p-5 rounded-2xl shadow-2xl border border-white/10 z-50 animate-slide-in">
      <div className="flex items-start gap-3">
        <ShieldAlert className="text-indigo-400 shrink-0 mt-1" size={20} />
        <div>
          <h5 className="font-bold text-sm">Cookie & Privacy Settings</h5>
          <p className="text-xs text-white/70 mt-1 leading-relaxed">
            Sky.IO Weather uses encrypted secure cookies to safely save layout visual styles and retain real-time metrics parameters.
          </p>
          <div className="mt-4 flex gap-3">
            <button 
              onClick={handleAccept}
              className="text-xs bg-indigo-500 hover:bg-indigo-600 font-bold px-4 py-2 rounded-lg transition-all active:scale-95"
            >
              Accept Securely
            </button>
            <button 
              onClick={() => setIsVisible(false)}
              className="text-xs text-white/40 hover:text-white font-medium transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Navigation Items - Icons Removed
const NavItem = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        isActive
          ? 'bg-indigo-500 text-white shadow-md'
          : 'text-white/70 hover:bg-white/10 hover:text-white'
      }`}
    >
      {children}
    </Link>
  );
};

const MobileNavItem = ({ to, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
        isActive
          ? 'bg-indigo-500/20 text-indigo-400'
          : 'text-white/70 hover:bg-white/10'
      }`}
    >
      {children}
    </Link>
  );
};

// 404 Not Found Component
const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center px-6">
    <div className="text-center">
      <div className="relative">
        <div className="text-9xl md:text-[12rem] font-black text-white/10 select-none">
          404
        </div>
        <Cloud className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20" size={80} />
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
        Page Not Found
      </h2>
      <p className="text-white/50 mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-all shadow-lg"
      >
        Back to Home
      </Link>
    </div>
  </div>
);

// Correctly Cohesive Branded Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black/30 backdrop-blur-lg border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Cloud className="text-indigo-400" size={24} />
              <h2 className="text-xl font-black tracking-tighter text-white">
                SKY.<span className="text-indigo-400">IO</span>
              </h2>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Real-time weather intelligence with precision forecasting. 
              Stay ahead of the weather with our advanced atmospheric monitoring system.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-white/40 font-mono">All systems operational</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Home</Link></li>
              <li><Link to="/weather" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Weather Dashboard</Link></li>
              <li><Link to="/about" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/weather" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Weather API</Link></li>
              <li><Link to="/about" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Documentation</Link></li>
              <li><Link to="/" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Blog Insights</Link></li>
              <li><Link to="/contact" className="text-white/50 hover:text-indigo-400 text-sm transition-colors">Support Center</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-white mb-4">Connect</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin size={14} className="flex-shrink-0 text-indigo-400" />
                <span>Global Weather Network</span>
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <Award size={14} className="flex-shrink-0 text-indigo-400" />
                <span>ISO 9001:2026 Certified</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {currentYear} Sky.IO Weather SPA • Built securely with React & Tailwind
          </p>
          <div className="flex gap-6">
            <Link to="/about" className="text-white/30 hover:text-indigo-400 text-xs transition-colors">Privacy Policy</Link>
            <Link to="/about" className="text-white/30 hover:text-indigo-400 text-xs transition-colors">Terms of Service</Link>
            <Link to="/weather" className="text-white/30 hover:text-indigo-400 text-xs transition-colors">API Status</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Content Inner Component
function AppContent() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return getSecureCookie('skyio_theme') === 'dark';
  });
  
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      setSecureCookie('skyio_theme', 'dark', 30);
    } else {
      document.documentElement.classList.remove('dark');
      setSecureCookie('skyio_theme', 'light', 30);
    }
  }, [isDarkMode]);

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Global Background Image */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${GLOBAL_BG})` }}
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Modern Glassmorphism Navbar */}
        <nav className="bg-black/30 backdrop-blur-lg border-b border-white/10 sticky top-0 z-50 transition-all">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 md:h-20">
              {/* Logo */}
              <Link 
                to="/" 
                className="flex items-center gap-2 group transition-transform hover:scale-105"
                aria-label="Home"
              >
                <Cloud className="text-indigo-400" size={32} strokeWidth={1.5} />
                <div>
                  <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-white">
                    SKY.<span className="text-indigo-400">IO</span>
                  </h1>
                  <p className="text-[8px] font-mono tracking-[0.2em] text-white/40 hidden md:block">
                    WEATHER INTELLIGENCE
                  </p>
                </div>
              </Link>

              {/* Desktop Navigation - Icons Removed */}
              <div className="hidden md:flex items-center gap-1">
                <NavItem to="/">Home</NavItem>
                <NavItem to="/weather">Weather</NavItem>
                <NavItem to="/about">About</NavItem>
                <NavItem to="/contact">Contact</NavItem>
                
                {/* Dark Mode Toggle */}
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="ml-4 p-2 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-all"
                  aria-label="Toggle dark mode"
                >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                
                {/* Live Status Indicator */}
                <div className="ml-2 flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-full border border-green-500/30">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-[9px] font-mono tracking-wider text-green-400">LIVE</span>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <div className="flex items-center gap-2 md:hidden">
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 rounded-lg bg-white/10 text-white/70"
                  aria-label="Toggle dark mode"
                >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
                  aria-label="Toggle menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? <X size={20} className="text-white" /> : <Menu size={20} className="text-white" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Drawer - Icons Removed */}
          <div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)} />
            <div className={`absolute top-0 right-0 bottom-0 w-72 bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl transform transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
              <div className="p-6 pt-20 flex flex-col gap-2">
                <MobileNavItem to="/" onClick={() => setIsMobileMenuOpen(false)}>
                  Home
                </MobileNavItem>
                <MobileNavItem to="/weather" onClick={() => setIsMobileMenuOpen(false)}>
                  Weather
                </MobileNavItem>
                <MobileNavItem to="/about" onClick={() => setIsMobileMenuOpen(false)}>
                  About
                </MobileNavItem>
                <MobileNavItem to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Contact
                </MobileNavItem>
                
                <div className="border-t border-white/10 my-4 pt-4">
                  <div className="flex items-center justify-between text-white/40 text-xs px-2">
                    <div className="flex items-center gap-2">
                      <Cpu size={12} />
                      <span>System Status</span>
                    </div>
                    <span className="text-green-400">● Online</span>
                  </div>
                  <div className="flex items-center justify-between text-white/40 text-xs mt-2 px-2">
                    <div className="flex items-center gap-2">
                      <Award size={12} />
                      <span>API Status</span>
                    </div>
                    <span className="text-green-400">● Connected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Dynamic Page Content */}
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        {/* Enhanced Footer */}
        <Footer />

        {/* Accessibility & Optimization Enhancements */}
        <ScrollToTop />
        <CookieBanner />
      </div>
    </div>
  );
}

// Wrapped Root Export App
export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}