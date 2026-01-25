'use client';

import { motion } from 'framer-motion';
import { FileText, Briefcase, CheckCircle, Rocket } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

// Icon map
const iconMap: { [key: string]: React.ReactNode } = {
  FileText: <FileText size={24} />,
  Briefcase: <Briefcase size={24} />,
  CheckCircle: <CheckCircle size={24} />,
  Rocket: <Rocket size={24} />
};

interface StepProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const StepCard = ({ number, title, description, icon }: StepProps) => {
  return (
    <motion.div className="p-6 border border-gray-200 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white h-full" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
 

      {/* Icon */}
      <motion.div className="mb-4 inline-flex p-3 rounded-lg bg-gray-50 text-primary" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        {icon}
      </motion.div>

      {/* Content */}
      <motion.h3 className="typography-h4 text-heading-primary mb-3" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {title}
      </motion.h3>
      <motion.p className="typography-body text-gray-600" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {description}
      </motion.p>
    </motion.div>
  );
};

export default function BusinessSetup() {
  const steps = content.businessSetup.steps.map(step => ({
    ...step,
    icon: iconMap[step.icon] || <FileText size={24} />
  }));

  return (
    <section id="business-setup" className="py-20 bg-gray-800 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          <SectionHeader 
            label={content.businessSetup.label}
            align="center" 
            color="rgba(255, 255, 255, 0.6)" 
            lineMaxWidth="max-w-xs" 
          />
          <motion.h2 className="typography-h1 text-white mb-6" variants={itemVariants}>
            {content.businessSetup.title}
          </motion.h2>
        </motion.div>

        {/* Step Cards Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {steps.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div className="text-center " initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants}>
           <div className="flex flex-col items-center justify-center">
            <motion.p className="typography-body-lg text-white mb-6" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.businessSetup.cta_text}
            </motion.p>
            <motion.a href={content.businessSetup.cta_button_href} className="btn-primary uppercase" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {content.businessSetup.cta_button}
            </motion.a>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
