'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, Check } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

interface FAQItemProps {
  question: string;
  answer: string | string[];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const FAQItem = ({ question, answer, isOpen, onToggle, index }: FAQItemProps) => {
  const answerArray = Array.isArray(answer) ? answer : [answer];
  
  return (
    <motion.div className="" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <button
        onClick={onToggle}
        className="w-full py-6 text-left flex items-center gap-4 hover:text-primary transition-colors duration-200"
      >
        {/* Blue circular icon with white dot */}
        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white"></div>
        </div>
        
        <motion.h3 className="typography-h4 text-heading-primary flex-grow text-left" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {question}
        </motion.h3>
        
        {/* Chevron icon */}
        {isOpen ? (
          <ChevronUp size={20} className="text-primary flex-shrink-0" />
        ) : (
          <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
        )}
      </button>
      
      <motion.div
        initial={{ maxHeight: 0, opacity: 0 }}
        animate={isOpen ? { maxHeight: 400, opacity: 1 } : { maxHeight: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <motion.div className="pb-6 pl-14">
          {answerArray.map((item, idx) => (
            <div key={idx} className="mb-3 last:mb-0">
              {item.includes('✓') || item.startsWith('✓') ? (
                <div className="flex items-start gap-3">
                  <Check size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="typography-body text-gray-700 leading-relaxed">
                    {item.replace(/^✓\s*/, '')}
                  </p>
                </div>
              ) : (
                <p className="typography-body text-gray-700 leading-relaxed">
                  {item}
                </p>
              )}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = content.faq;

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20  relative overflow-hidden">
    

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          <SectionHeader label="FAQ" />
          <motion.h2 className="typography-h1 text-heading-primary mb-4 text-center" variants={itemVariants}>
            Frequently asked questions
          </motion.h2>
          <motion.p className="typography-body-lg text-gray-600" variants={itemVariants}>
            Find answers to common questions about our services, processes, and how we work.
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div className=" rounded-lg overflow-hidden bg-white" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
