'use client';

import { FileCheck, Clock, MessageSquare, FileText, DollarSign, Headphones } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

interface FeatureCardProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FeatureCard = ({ number, title, description, icon }: FeatureCardProps) => {
  return (
    <div className="relative  rounded-lg p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
      {/* Icon Circle */}
      <div className='flex justify-start items-center gap-4'>
      <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-4">
        <div className="text-white">
          {icon}
        </div>
      </div>
      <h4 className="typography-h4 text-white mb-3">
        {title}
      </h4>
      </div>
    
      
      {/* Number Badge */}
      {/* <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold typography-small">
        {number}
      </div> */}
      
      {/* Title */}
    
      
      {/* Description */}
      <p className="typography-body text-white/90">
        {description}
      </p>
    </div>
  );
};

export default function Features() {
  const features = [
    {
      number: 1,
      title: "NO CONTRACT NEEDED",
      description: "Start working with us immediately without any long-term commitments. We believe in earning your trust through our service quality, not binding contracts.",
      icon: <FileCheck size={24} />
    },
    {
      number: 2,
      title: "3 DAY FREE TRIAL",
      description: "Experience our premium dispatch services risk-free for 3 full days. See the difference our expertise makes before making any commitment.",
      icon: <Clock size={24} />
    },
    {
      number: 3,
      title: "QUALITY COMMUNICATION",
      description: "Our dispatchers maintain clear, professional, and timely communication with both carriers and brokers, ensuring smooth operations and transparency throughout the process.",
      icon: <MessageSquare size={24} />
    },
    {
      number: 4,
      title: "Paperwork, handled effortlessly",
      description: "Let us take care of all the documentation and paperwork. Our team handles everything efficiently, so you can focus on what matters most - your business.",
      icon: <FileText size={24} />
    },
    {
      number: 5,
      title: "Premium Pay Per Mile",
      description: "We negotiate the best rates for you. Our premium pay-per-mile structure ensures you get maximum value for every mile your fleet travels.",
      icon: <DollarSign size={24} />
    },
    {
      number: 6,
      title: "AFTER HOURS SUPPORT",
      description: "Logistics never sleeps, and neither do we. Our 24/7 after-hours support ensures you always have someone to help, whenever you need it.",
      icon: <Headphones size={24} />
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image with Truck */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(https://houseofdispatch.com/wp-content/uploads/2022/07/House-of-dispatch-flatbed-stepdeck-384x288.jpg)',
            filter: 'grayscale(100%) brightness(0.9)'
          }}
        ></div>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionHeader 
            label="FEATURES" 
            align="center" 
            color="rgba(255, 255, 255, 0.6)" 
            lineMaxWidth="max-w-xs" 
          />
          <h2 className="typography-h1 text-white mb-0">
            NOT JUST ANOTHER DISPATCH COMPANY
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
