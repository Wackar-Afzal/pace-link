'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import Link from 'next/link';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

// Logo filename options to try (in order of preference)
const LOGO_OPTIONS = [
  '/slogan.png',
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
    <motion.footer className="bg-gray-900 text-white overflow-x-hidden" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {/* Left Section - Company Info & Navigation */}
          <motion.div variants={itemVariants}>
            {/* Logo */}
            <motion.div className="flex items-center gap-3 mb-6" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Link href="/" className="flex items-center">
                <motion.img
                  ref={logoRef}
                  src={logoSrc}
                  alt={content.footer.company_name}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>
            <div className='mb-4 flex flex-col gap-4'>
              <h2 className='typography-h4 text-white font-bold'>
                powered by 
              </h2>
                 <div className='flex gap-4 mb-6 flex-wrap'>
            <img src="./DAT LOGO.png" alt="Logo dat" className="h-8" />
            <img src="./KOF LOGO.jpg" alt="Logo kof" className="h-8" />
            <img src="./TQL logo.jpg" alt="Logo tql" className="h-8" />
            <img src="./SCHNIDER LOGO.jpg" alt="Logo schin" className="h-8" />
          </div>
            </div>
          

          

            {/* Address */}
            <motion.p className="typography-body text-white/90 mb-6" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.footer.address.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i < content.footer.address.split('\n').length - 1 && <br />}
                </span>
              ))}
            </motion.p>

            {/* Social Media Icons */}
            <motion.div className="flex items-center gap-4 mb-6" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.footer.social_links.map((social, index) => {
                const iconMap: { [key: string]: React.ReactNode } = {
                  Facebook: <Facebook size={18} className="text-white" />,
                  Twitter: <Twitter size={18} className="text-white" />,
                  LinkedIn: <Linkedin size={18} className="text-white" />,
                  Instagram: <Instagram size={18} className="text-white" />,
                  YouTube: <Youtube size={18} className="text-white" />
                };
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label={social.icon}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {iconMap[social.icon]}
                  </motion.a>
                );
              })}
            </motion.div>

          </motion.div>
         

          {/* Middle Section - Sitemap */}
          <motion.div variants={itemVariants}>
            {/* Header */}
            <motion.div className="flex items-center gap-3 mb-6" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h3 className="typography-small text-white uppercase tracking-wider">SITEMAP</h3>
              <div className="h-px w-12 bg-blue-600"></div>
            </motion.div>

            {/* Sitemap Links */}
            <motion.nav className="space-y-3" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.footer.sitemap.map((link, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <motion.a 
                    href={link.href} 
                    className="typography-body text-white/80 hover:text-white transition-colors block"
                    whileHover={{ x: 5 }}
                  >
                    {link.label}
                  </motion.a>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>

          {/* Right Section - Subscribe */}
          <motion.div className="relative" variants={itemVariants}>
            {/* Globe Background Graphic */}
            <motion.div className="absolute top-0 right-0 opacity-10 pointer-events-none" initial={{ rotate: 0 }} whileInView={{ rotate: 360 }} viewport={{ once: true }} transition={{ duration: 20, repeat: Infinity, repeatType: "loop" }}>
              <Globe size={200} className="text-white" />
            </motion.div>

            {/* Header */}
            <motion.div className="flex items-center gap-3 mb-6 relative z-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h3 className="typography-small text-white uppercase tracking-wider">{content.footer.subscribe_title}</h3>
              <div className="h-px w-12 bg-blue-600"></div>
            </motion.div>

            {/* Description */}
            <motion.p className="typography-body text-white/90 mb-6 relative z-10" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.footer.subscribe_description}
            </motion.p>

            {/* Email Form */}
            <motion.form onSubmit={handleSubscribe} className="relative z-10 space-y-4" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 typography-body focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
                variants={itemVariants}
                whileFocus={{ scale: 1.02 }}
              />
              <motion.button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg typography-body-lg font-bold uppercase tracking-wide transition-all duration-300"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {content.footer.subscribe_button}
              </motion.button>
            </motion.form>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Copyright Bar */}
      <motion.div className="bg-gray-800 border-t border-gray-700" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <motion.div className="text-center typography-small text-white/80" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {content.footer.copyright} |{' '}
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            {' | '}
            <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
          </motion.div>
        </div>
      </motion.div>
    </motion.footer>
  );
}
