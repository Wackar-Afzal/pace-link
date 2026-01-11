'use client';

import { useState, useRef } from 'react';

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Using local video from public folder
  const videoUrl = "/hero.mp4";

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
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '5.5rem', boxSizing: 'border-box' }}>
        <div className="max-w-4xl w-full text-center">
          {/* Main Headline */}
          <h1 className="typography-h1 text-heading-white mb-8 drop-shadow-2xl uppercase">
            YOUR VIRTUAL<br />DRIVING ASSISTANT
          </h1>

          {/* Descriptive Paragraph in quotes */}
          <p className="typography-body-lg text-heading-white mb-8 max-w-3xl mx-auto drop-shadow-lg italic">
            "We specialize in best communication, comprehensive dispatching services designed to maximize fleet uptime, ensuring your vehicles remain operational and deliver efficient, reliable service to our valued customers."
          </p>

          {/* Tagline - styled like reference */}
          <p className="typography-h2 text-heading-white mb-12 drop-shadow-lg italic">
            Time is money, we save you both
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <button className="btn-primary uppercase">
              GET A QUOTE
            </button>
            <button className="btn-secondary uppercase">
              EXPLORE OUR SERVICES
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
