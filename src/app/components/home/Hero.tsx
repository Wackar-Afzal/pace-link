'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import content from '@/data/content.json';
import { fadeInUp, fadeInDown, containerVariants, itemVariants } from '@/app/utils/animations';

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Using local video from public folder
  const videoUrl = content.hero.video;

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" style={{ height: '100vh' }}>
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0, filter: 'grayscale(100%)' }}
          onLoadedData={() => setVideoLoaded(true)}
          onCanPlay={() => setVideoLoaded(true)}
          onError={(e) => {
            console.error('Video loading error:', e);
          }}
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Dark transparent overlay mask */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
      </div>

      {/* Content - Centered accounting for fixed header at top */}
      <motion.div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '5.5rem', boxSizing: 'border-box' }} variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="max-w-4xl w-full text-center">
          {/* Main Headline */}
          <motion.h1 className="typography-h1 text-heading-white mb-8 drop-shadow-2xl uppercase" variants={itemVariants}>
            {content.hero.title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < content.hero.title.split('\n').length - 1 && <br />}
              </span>
            ))}
          </motion.h1>

          {/* Descriptive Paragraph in quotes */}
          <motion.p className="typography-body-lg text-heading-white mb-8 max-w-3xl mx-auto drop-shadow-lg italic" variants={itemVariants}>
            "{content.hero.subtitle}"
          </motion.p>

          {/* Tagline - styled like reference */}
          <motion.p className="typography-h2 text-heading-white mb-12 drop-shadow-lg italic" variants={itemVariants}>
            {content.hero.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center" variants={itemVariants}>
            <a href={content.hero.cta_primary_href} className="btn-primary uppercase">
              {content.hero.cta_primary}
            </a>
            <a href={content.hero.cta_secondary_href} className="btn-secondary uppercase">
              {content.hero.cta_secondary}
            </a>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}
