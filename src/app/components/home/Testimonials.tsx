'use client';

import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

interface TestimonialProps {
  name: string;
  role: string;
  headline: string;
  content: string;
  rating: number;
  avatar?: string;
}

const TestimonialCard = ({ name, role, headline, content, rating, avatar }: TestimonialProps) => {
  return (
    <div className="p-4 md:p-5 bg-gray-50 rounded-lg h-full flex flex-col max-w-sm mx-auto">
      {/* Profile Picture at Top */}
      <div className="flex justify-center mb-3">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-orange-400"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center border-2 border-orange-400">
            <span className="text-white font-semibold typography-body">
              {name.charAt(0)}
            </span>
          </div>
        )}
      </div>

      {/* Rating Stars */}
      <div className="flex items-center justify-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>

      {/* Headline */}
      <h6 className="typography-h4 text-heading-primary text-center mb-3 font-bold line-clamp-2">
        {headline}
      </h6>

      {/* Content */}
      <p className="typography-span text-gray-700 mb-4 leading-relaxed flex-grow text-center line-clamp-4">
        "{content}"
      </p>

      {/* Author Name */}
      <p className="typography-body font-bold text-heading-primary text-center">
        {name}
      </p>
    </div>
  );
};

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials = [
    {
      name: "John Martinez",
      role: "Owner-Operator",
      headline: "This is one of the best dispatch services for trucking businesses",
      content: "PACE LINK transformed our dispatch operations. Their communication is top-notch and we've seen a 30% increase in efficiency. The no-contract approach gave us the flexibility we needed.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces"
    },
    {
      name: "Sarah Chen",
      role: "Fleet Manager",
      headline: "Game-changing dispatch service with exceptional support",
      content: "The 3-day free trial was a game-changer. We immediately saw the value and signed up. Their dispatchers are professional, responsive, and truly understand our business needs.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces"
    },
    {
      name: "Michael Rodriguez",
      role: "Operations Director",
      headline: "Best dispatch service we've worked with",
      content: "Best dispatch service we've worked with. The after-hours support is incredible - they're always available when we need them. Our drivers appreciate the quality communication.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces"
    },
    {
      name: "Emily Thompson",
      role: "Owner",
      headline: "Seamless business setup and operational excellence",
      content: "Setting up our trucking LLC through PACE LINK was seamless. Their team guided us through every step, and we were operational faster than we expected. Highly recommend!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces"
    },
    {
      name: "David Kim",
      role: "Fleet Owner",
      headline: "Premium pay structure that maximizes revenue",
      content: "The premium pay per mile structure has significantly improved our revenue. Their expertise in negotiating rates is unmatched. We're very satisfied with the service.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces"
    },
    {
      name: "Lisa Anderson",
      role: "Operations Manager",
      headline: "Professional IT services that modernized our business",
      content: "PACE LINK's IT services helped us modernize our business. They built our website and set up our cloud infrastructure. Professional, reliable, and affordable.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces"
    }
  ];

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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionHeader 
            label="TESTIMONIALS" 
            align="center" 
            lineMaxWidth="max-w-xs" 
          />
          <h2 className="typography-h1 text-heading-primary mb-4">
            What Says Our Happy Clients
          </h2>
          <p className="typography-body-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients about their experience working with us.
          </p>
        </div>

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
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
