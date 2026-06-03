// src/components/CookieBanner.js
import React, { useState, useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';
import { setSecureCookie, getSecureCookie } from '../utils/security';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = getSecureCookie('skyio_cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  // Handle Close via Escape key for enhanced UX/accessibility
  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVisible(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  const handleAccept = () => {
    setSecureCookie('skyio_cookie_consent', 'accepted', 365);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside 
      className="fixed bottom-6 right-6 max-w-md bg-slate-900/95 backdrop-blur-xl text-white p-5 rounded-2xl shadow-2xl border border-white/10 z-50 animate-slide-in"
      aria-label="Cookie and privacy settings banner"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="text-blue-400 shrink-0 mt-1" size={20} aria-hidden="true" />
        <div>
          <h5 className="font-bold text-sm">Cookie & Privacy Settings</h5>
          <p className="text-xs text-white/70 mt-1 leading-relaxed">
            Sky.IO Weather uses secure cookies to enhance analytics performance and save dashboard preferences locally.
          </p>
          <div className="mt-4 flex gap-3">
            <button 
              onClick={handleAccept}
              className="text-xs bg-blue-500 hover:bg-blue-600 font-bold px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              Accept Securely
            </button>
            <button 
              onClick={() => setIsVisible(false)}
              className="text-xs text-white/40 hover:text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-white/20 rounded-md px-1 py-0.5"
              aria-label="Close privacy settings"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default CookieBanner;