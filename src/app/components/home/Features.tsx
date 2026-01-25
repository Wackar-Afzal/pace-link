'use client';

import { motion } from 'framer-motion';
import { FileCheck, Clock, MessageSquare, FileText, DollarSign, Headphones } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

// Map icon names to components
const iconMap: { [key: string]: React.ReactNode } = {
  FileCheck: <FileCheck size={24} />,
  Clock: <Clock size={24} />,
  MessageSquare: <MessageSquare size={24} />,
  FileText: <FileText size={24} />,
  DollarSign: <DollarSign size={24} />,
  Headphones: <Headphones size={24} />
};

interface FeatureCardProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const FeatureCard = ({ number, title, description, icon }: FeatureCardProps) => {
  return (
    <motion.div className="relative  rounded-lg p-6 border border-white/20 hover:bg-white/15 transition-all duration-300" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {/* Icon Circle */}
      <motion.div className='flex justify-start items-center gap-4' initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-4">
        <div className="text-white">
          {icon}
        </div>
      </div>
      <motion.h4 className="typography-h4 text-white mb-3" variants={fadeInUp}>
        {title}
      </motion.h4>
      </motion.div>
    
      
      {/* Number Badge */}
      {/* <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold typography-small">
        {number}
      </div> */}
      
      {/* Title */}
    
      
      {/* Description */}
      <motion.p className="typography-body text-white/90" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {description}
      </motion.p>
    </motion.div>
  );
};

export default function Features() {
  const features = content.features.map(feature => ({
    ...feature,
    icon: iconMap[feature.icon] || <FileCheck size={24} />
  }));

  return (
    <section id="about" className="relative py-20 overflow-hidden">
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
      <motion.div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
        {/* Header */}
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <SectionHeader 
            label="FEATURES" 
            align="center" 
            color="rgba(255, 255, 255, 0.6)" 
            lineMaxWidth="max-w-xs" 
          />
          <motion.h2 className="typography-h1 text-white mb-0" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            NOT JUST ANOTHER DISPATCH COMPANY
          </motion.h2>
        </motion.div>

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
      </motion.div>
    </section>
  );
}
