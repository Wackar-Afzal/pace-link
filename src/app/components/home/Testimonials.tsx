'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, imageVariants, containerVariants, itemVariants } from '@/app/utils/animations';

interface TestimonialProps {
  name: string;
  role: string;
  headline: string;
  content: string;
  rating: number;
  avatar?: string;
}

const TestimonialCard = ({ name, role, headline, content, rating, avatar }: TestimonialProps) => (
  <motion.div className="p-4 md:p-5 bg-gray-50 rounded-lg h-full flex flex-col max-w-sm mx-auto" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
    {/* Profile Picture at Top */}
    <motion.div className="flex justify-center mb-3" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      {avatar ? (
        <motion.img
          src={avatar}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-2 border-orange-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center border-2 border-orange-400">
          <span className="text-white font-semibold typography-body">
            {name.charAt(0)}
          </span>
        </div>
      )}
    </motion.div>

    {/* Rating Stars */}
    <motion.div className="flex items-center justify-center gap-1 mb-3" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
        />
      ))}
    </motion.div>

    {/* Headline */}
    <motion.h6 className="typography-h4 text-heading-primary text-center mb-3 font-bold line-clamp-2" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {headline}
    </motion.h6>

    {/* Content */}
    <motion.p className="typography-span text-gray-700 mb-4 leading-relaxed flex-grow text-center line-clamp-4" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      "{content}"
    </motion.p>

    {/* Author Name */}
    <motion.p className="typography-body font-bold text-heading-primary text-center" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {name}
    </motion.p>
  </motion.div>
);

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials = content.testimonials.testimonials;

  // Auto-play functionality
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      }, 5000); // Change slide every 5 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 10000);
  };

  // Create extended array for infinite loop effect
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#f0f7ff' }}>
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(0, 102, 204, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 102, 204, 0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
        <SectionHeader 
          label="TESTIMONIALS" 
          align="center" 
          lineMaxWidth="max-w-xs" 
        />
        <motion.h2 className="typography-h1 text-heading-primary mb-4" variants={itemVariants}>
          What Says Our Happy Clients
        </motion.h2>
        <motion.p className="typography-body-lg text-gray-600 max-w-2xl mx-auto" variants={itemVariants}>
          Don't just take our word for it - hear from our satisfied clients about their experience working with us.
        </motion.p>
      </motion.div>
      {/* Testimonials Slider - Shows 3 cards on desktop, 1 on mobile */}
      <div 
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slider Container - Mobile: 1 card, Desktop: 3 cards */}
        <div className="relative">
            {/* Mobile Slider - 1 card at a time */}
            <div 
              className="md:hidden flex gap-4 transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(calc(-${currentIndex} * (100% + 1rem)))`
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-full"
                >
                  <TestimonialCard
                    name={testimonial.name}
                    role={testimonial.role}
                    headline={testimonial.headline}
                    content={testimonial.content}
                    rating={testimonial.rating}
                    avatar={testimonial.avatar}
                  />
                </div>
              ))}
            </div>

            {/* Desktop Slider - 3 cards at a time */}
            <div 
              className="hidden md:flex gap-6 transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(calc(-${currentIndex} * (100% / 3 + 1.5rem)))`
              }}
            >
              {extendedTestimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3"
                >
                  <TestimonialCard
                    name={testimonial.name}
                    role={testimonial.role}
                    headline={testimonial.headline}
                    content={testimonial.content}
                    rating={testimonial.rating}
                    avatar={testimonial.avatar}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Show on all devices */}
          <button
            onClick={goToPrevious}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6 text-gray-600" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6 text-gray-600" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={
                index === currentIndex
                  ? 'w-2 h-2 rounded-full transition-all duration-300 bg-primary w-8'
                  : 'w-2 h-2 rounded-full transition-all duration-300 bg-gray-300 hover:bg-gray-400'
              }
              aria-label={'Go to slide ' + (index + 1)}
            />
          ))}
        </div>
    </section>
  );
}
