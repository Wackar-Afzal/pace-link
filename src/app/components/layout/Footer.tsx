'use client';

import { useState, useRef, useEffect } from 'react';
import { Globe, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import Link from 'next/link';

// Logo filename options to try (in order of preference)
const LOGO_OPTIONS = [
  '/pacelogono.png',
  '/pacelogo.png',
  '/pace-link-logo.svg',
  '/logo.png',
  '/logo.svg',
  '/pace-link-white.png',
  '/pace-link-logo-white.png',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [logoSrc, setLogoSrc] = useState(LOGO_OPTIONS[0]);
  const logoRef = useRef<HTMLImageElement>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscribed:', email);
    setEmail('');
  };

  const handleLogoError = () => {
    const currentIndex = LOGO_OPTIONS.indexOf(logoSrc);
    if (currentIndex < LOGO_OPTIONS.length - 1) {
      setLogoSrc(LOGO_OPTIONS[currentIndex + 1]);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Section - Company Info & Navigation */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <Link href="/" className="flex items-center">
                <img
                  ref={logoRef}
                  src={logoSrc}
                  alt="PACE LINK LOGISTICS"
                  className="h-12 w-auto object-contain"
                  onError={handleLogoError}
                />
              </Link>
            </div>

          

            {/* Address */}
            <p className="typography-body text-white/90 mb-6">
              30 N Gould St Ste R<br />
              Sheridan, WY 82801
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={18} className="text-white" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={18} className="text-white" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} className="text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={18} className="text-white" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube size={18} className="text-white" />
              </a>
            </div>

          </div>

          {/* Middle Section - Sitemap */}
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <h3 className="typography-small text-white uppercase tracking-wider">SITEMAP</h3>
              <div className="h-px w-12 bg-blue-600"></div>
            </div>

            {/* Sitemap Links */}
            <nav className="space-y-3">
              <div>
                <a href="#" className="typography-body text-white/80 hover:text-white transition-colors block">
                  Home
                </a>
              </div>
              <div>
                <a href="#services" className="typography-body text-white/80 hover:text-white transition-colors block">
                  Carrier Services
                </a>
              </div>
              <div>
                <a href="#mc-leasing" className="typography-body text-white/80 hover:text-white transition-colors block">
                  MC Leasing Services
                </a>
              </div>
              <div>
                <a href="#business-setup" className="typography-body text-white/80 hover:text-white transition-colors block">
                  Business Setup
                </a>
              </div>
              <div>
                <a href="#it-services" className="typography-body text-white/80 hover:text-white transition-colors block">
                  IT & Digital Services
                </a>
              </div>
              <div>
                <a href="#about" className="typography-body text-white/80 hover:text-white transition-colors block">
                  About
                </a>
              </div>
              <div>
                <a href="#" className="typography-body text-white/80 hover:text-white transition-colors block">
                  Contact Us
                </a>
              </div>
            </nav>
          </div>

          {/* Right Section - Subscribe */}
          <div className="relative">
            {/* Globe Background Graphic */}
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
              <Globe size={200} className="text-white" />
            </div>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <h3 className="typography-small text-white uppercase tracking-wider">SUBSCRIBE</h3>
              <div className="h-px w-12 bg-blue-600"></div>
            </div>

            {/* Description */}
            <p className="typography-body text-white/90 mb-6 relative z-10">
              Don't miss PACE LINK LOGISTICS latest news and events. Subscribe to our newsletter channel and be informed
            </p>

            {/* Email Form */}
            <form onSubmit={handleSubscribe} className="relative z-10 space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 typography-body focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg typography-body-lg font-bold uppercase tracking-wide transition-all duration-300"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center typography-small text-white/80">
            © 2026 PACE LINK LOGISTICS |{' '}
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            {' | '}
            <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
