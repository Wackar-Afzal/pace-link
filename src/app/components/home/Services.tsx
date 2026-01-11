'use client';

import SectionHeader from '../shared/SectionHeader';

interface ServiceCardProps {
  title: string;
  image: string;
  delay?: number;
}

const ServiceCard = ({ title, image, delay = 0 }: ServiceCardProps) => {
  return (
    <div 
      className="w-full sm:w-1/2 lg:w-1/4 px-2 mb-6 group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <a href="#" className="block relative overflow-hidden rounded-lg cursor-pointer">
        {/* Image Container */}
        <div className="relative w-full h-64 overflow-hidden rounded-lg">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
            style={{ backgroundImage: `url(${image})` }}
          >
            {/* Dark overlay - darker by default, lighter on hover */}
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-300"></div>
          </div>
          
          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4">
            {/* Title */}
            <h3 className="typography-h4 text-white text-center uppercase mb-6 drop-shadow-2xl z-20">
              {title.split('/').map((part, i) => (
                <span key={i}>
                  {part.trim()}
                  {i < title.split('/').length - 1 && <br />}
                </span>
              ))}
            </h3>
            
            {/* Decorative Line - Horizontal bracket style */}
            <div className="w-full max-w-xs relative h-1 mt-2">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Main horizontal line with bracket ends */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Left bracket extension */}
                  <div className="absolute left-0 h-full w-12 bg-gray-400 group-hover:bg-orange-500 transition-colors duration-300" 
                       style={{ clipPath: 'polygon(0 0, 75% 0, 100% 50%, 75% 100%, 0 100%)' }}></div>
                  
                  {/* Center line */}
                  <div className="flex-1 h-full bg-gray-400 group-hover:bg-orange-500 transition-colors duration-300 mx-12"></div>
                  
                  {/* Right bracket extension */}
                  <div className="absolute right-0 h-full w-12 bg-gray-400 group-hover:bg-orange-500 transition-colors duration-300"
                       style={{ clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 25% 100%, 0 50%)' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

export default function Services() {
  // Service cards
  const services = [
    {
      title: "FLATBED / STEP DECK",
      image: "https://houseofdispatch.com/wp-content/uploads/2022/07/House-of-dispatch-flatbed-stepdeck-384x288.jpg"
    },
    {
      title: "DRY VAN",
      image: "https://houseofdispatch.com/wp-content/uploads/2018/07/service3.jpg"
    },
    {
      title: "REEFER",
      image: "https://houseofdispatch.com/wp-content/uploads/2022/07/House-of-dispatch-Reefers-384x288.jpg"
    },
    {
      title: "BOX TRUCK",
      image: "https://houseofdispatch.com/wp-content/uploads/2022/07/House-of-dispatch-Box-trucks-384x288.jpg"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12">
          <SectionHeader label="CARRIER SERVICES" />
          
          {/* Main Headline */}
          <h1 className="typography-h1 text-heading-primary mb-0">
            You have a need, we have the{' '}
            <span style={{ color: '#007de1' }}>SOLUTION</span>
          </h1>
        </div>

        {/* Service Cards Grid */}
        <div className="flex flex-wrap -mx-2 mb-12">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              image={service.image}
              delay={index * 150}
            />
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-12">
          <p className="typography-body-lg text-gray-600">
            Our range of services are available through{' '}
            <span className="border-b-2 pb-1" style={{ color: '#007de1', borderBottomColor: '#007de1' }}>
              Dispatch
            </span>
            {' '}&{' '}
            <span className="border-b-2 pb-1" style={{ color: '#ff1932', borderBottomColor: '#ff1932' }}>
              After-Hours Dispatch
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
