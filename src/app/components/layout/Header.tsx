'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

// Logo filename options to try (in order of preference)
const LOGO_OPTIONS = [
  '/pacelogono.png',
  '/pace-link-logo.svg',
  '/logo.png',
  '/logo.svg',
  '/pace-link-white.png',
  '/pace-link-logo-white.png',
];

export default function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState(LOGO_OPTIONS[0]);
  const [logoErrorCount, setLogoErrorCount] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogoError = () => {
    // Only try next option if we haven't exhausted all options
    if (logoErrorCount < LOGO_OPTIONS.length - 1) {
      const nextIndex = logoErrorCount + 1;
      setLogoSrc(LOGO_OPTIONS[nextIndex]);
      setLogoErrorCount(nextIndex);
    }
  };

  return (
    <header className="fixed top-3 z-50 w-full" >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-16 bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg flex items-center justify-between px-6 border border-gray-100">
          <Link href="/" className="flex items-center">
            {/* Logo Image - Supports multiple filename formats */}
            <img
              src={logoSrc}
              alt="PACE LINK LOGISTICS"
              className="h-12 w-auto object-contain"
              onError={handleLogoError}
            />
          </Link>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#" className="typography-body font-medium hover:text-primary transition-all hover:scale-105">Home</a>
            
            {/* Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center gap-1 typography-body font-medium hover:text-primary transition-all hover:scale-105"
              >
                Services
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {/* Dropdown Menu */}
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <a
                    href="#services"
                    onClick={() => setIsServicesOpen(false)}
                    className="block px-4 py-3 typography-body text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    Carrier Services
                  </a>
                  <a
                    href="#mc-leasing"
                    onClick={() => setIsServicesOpen(false)}
                    className="block px-4 py-3 typography-body text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    MC Leasing services
                  </a>
                  <a
                    href="#business-setup"
                    onClick={() => setIsServicesOpen(false)}
                    className="block px-4 py-3 typography-body text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    Business Setup
                  </a>
                  <a
                    href="#it-services"
                    onClick={() => setIsServicesOpen(false)}
                    className="block px-4 py-3 typography-body text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    IT & Digital Services
                  </a>
                </div>
              )}
            </div>

            <a href="#about" className="typography-body font-medium hover:text-primary transition-all hover:scale-105">About</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="btn-success">Get a Quote</button>
          </div>
        </div>
      </div>
    </header>
  );
}

