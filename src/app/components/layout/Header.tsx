'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import content from '@/data/content.json';
import { fadeInDown, itemVariants } from '@/app/utils/animations';

// Logo filename options to try (in order of preference)
const LOGO_OPTIONS = [
  '/logo.png',
  
  '/pacelogono.png',
  '/pace-link-logo.svg',
  '/logo.png',
  '/logo.svg',
  '/pace-link-white.png',
  '/pace-link-logo-white.png',
];

export default function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

  // Close mobile menu when a link is clicked
  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  };

  const mobileMenuItemVariants = {
    hidden: { opacity: 0,  },
    visible: { opacity: 1,  transition: { duration: 0.3 } }
  };

  return (
    <motion.header className="fixed top-3 z-50 w-full" initial="hidden" animate="visible" variants={fadeInDown}>
      <div className="mx-auto max-w-7xl px-0 md:px-6 lg:px-8">
        <motion.div className="h-16 bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg flex items-center justify-between px-0 md:px-6 border border-gray-100" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <motion.img
              src={logoSrc}
              alt="PACE LINK LOGISTICS"
              className="h-12 w-auto object-contain"
              onError={handleLogoError}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-6 items-center">
            {content.header.nav.map((item, index) => (
              <motion.a 
                key={index}
                href={item.href} 
                className="typography-body font-medium hover:text-primary transition-all hover:scale-105"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Desktop CTA Button + Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <motion.a href={content.contact.cta_button_href} className="!hidden md:block btn-success" >
              {content.contact.cta_button}
            </motion.a>

            {/* Hamburger Menu Button - Mobile Only */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-heading-primary" />
              ) : (
                <Menu size={24} className="text-heading-primary" />
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden mt-2 bg-white/95 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <nav className="flex flex-col p-4 gap-2">
                {content.header.nav.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    onClick={handleMobileNavClick}
                    className="px-4 py-3 typography-body font-medium hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                    variants={mobileMenuItemVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 5 }}
                  >
                    {item.label}
                  </motion.a>
                ))}

                {/* Mobile CTA Button */}
                <motion.a
                  href={content.contact.cta_button_href}
                  onClick={handleMobileNavClick}
                  className="mt-2 btn-success text-center"
                  variants={mobileMenuItemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: content.header.nav.length * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {content.contact.cta_button}
                </motion.a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

