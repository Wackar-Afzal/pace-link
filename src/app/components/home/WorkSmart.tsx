'use client';

import { Mail } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

export default function WorkSmart() {
  return (
    <section className="relative py-0 overflow-hidden bg-gray-900">
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Left Section - Image */}
        <div className='relative h-[50vh] lg:h-[70vh] w-full lg:w-1/2'>
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80" 
            className="w-full h-full object-cover"
            alt="Work Smart"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Right Section - Content */}
        <div className="flex items-center justify-center p-6 md:p-8 lg:p-16 w-full lg:w-1/2">
          <div className="max-w-2xl w-full">
          
            {/* Title */}
            <h3 className="typography-h1 text-white mb-6">
              WORK SMART
            </h3>

            {/* Body Text */}
            <div className="text-white/90 mb-8 space-y-4">
              <p className="typography-body-lg">
                A better load is moved with-in 1 minute after getting posted, we move faster than that, With expertise in all major trucking industry software, from TMS systems to ELDs, our dispatchers are highly proficient and efficient. We specialize in facilitating seamless communication between brokers and carriers. Our dedicated legal team provides comprehensive support for any issues or challenges that may arise.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start">
              <button className="btn-white uppercase tracking-wide inline-flex items-center gap-2">
                <span>CONTACT US</span>
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
