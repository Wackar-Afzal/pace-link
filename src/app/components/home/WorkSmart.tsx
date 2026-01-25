'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, fadeInLeft, fadeInRight } from '@/app/utils/animations';

export default function WorkSmart() {
  return (
    <section className="relative py-0 overflow-hidden bg-gray-900">
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Left Section - Image */}
        <motion.div className='relative h-[50vh] lg:h-[70vh] w-full lg:w-1/2' variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.img 
            src={content.workSmart.image}
            className="w-full h-full object-cover"
            alt="Work Smart"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </motion.div>

        {/* Right Section - Content */}
        <motion.div className="flex items-center justify-center p-6 md:p-8 lg:p-16 w-full lg:w-1/2" variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="max-w-2xl w-full">
          
            {/* Title */}
            <motion.h3 className="typography-h1 text-white mb-6" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.workSmart.title}
            </motion.h3>

            {/* Body Text */}
            <motion.div className="text-white/90 mb-8 space-y-4" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p className="typography-body-lg">
                {content.workSmart.description}
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div className="flex justify-center lg:justify-start" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.a href={content.workSmart.buttonHref} className="btn-white uppercase tracking-wide inline-flex items-center gap-2" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <span>{content.workSmart.buttonText}</span>
                <Mail size={18} />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
