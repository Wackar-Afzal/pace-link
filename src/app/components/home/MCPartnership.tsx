'use client';

import { motion } from 'framer-motion';
import { Shield, Users, TrendingUp } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

// Icon map
const iconMap: { [key: string]: React.ReactNode } = {
  Shield: <Shield size={24} />,
  Users: <Users size={24} />,
  TrendingUp: <TrendingUp size={24} />
};

export default function MCPartnership() {
  const features = content.mcPartnership.features.map(feature => ({
    ...feature,
    icon: iconMap[feature.icon] || <Shield size={24} />
  }));

  return (
    <section id="mc-leasing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          <SectionHeader label={content.mcPartnership.label} />

          <motion.h2 className="typography-h1 text-heading-primary mb-6" variants={itemVariants}>
            {content.mcPartnership.title}
          </motion.h2>
        </motion.div>

        {/* Main Content */}
        <motion.div className="mb-12 max-w-4xl" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants}>
          <div className="typography-body-lg text-gray-700 space-y-4">
            {typeof content.mcPartnership.description === 'string' ? (
              <p>{content.mcPartnership.description}</p>
            ) : (
              content.mcPartnership.description.map((para, index) => (
                <p key={index}>{para}</p>
              ))
            )}
          </div>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-6 border border-gray-200 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white"
              variants={itemVariants}
            >
              <motion.div className="mb-4 inline-flex p-3 rounded-lg bg-gray-50 text-primary" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                {feature.icon}
              </motion.div>
              
              <motion.h3 className="typography-h4 text-heading-primary mb-3" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                {feature.title}
              </motion.h3>
              <motion.p className="typography-body text-gray-600" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                {feature.description}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
