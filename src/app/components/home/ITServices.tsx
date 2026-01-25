'use client';

import { motion } from 'framer-motion';
import { Globe, Smartphone, Cloud, BarChart3, Server, Shield } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

// Map icon names to components
const iconMap: { [key: string]: React.ReactNode } = {
  Globe: <Globe size={24} />,
  Smartphone: <Smartphone size={24} />,
  Cloud: <Cloud size={24} />,
  BarChart3: <BarChart3 size={24} />,
  Server: <Server size={24} />,
  Shield: <Shield size={24} />
};

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  services: string[];
}

const CategoryCard = ({ icon, title, services }: CategoryCardProps) => {
  return (
    <motion.div className="p-6 border border-gray-200 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white h-full" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {/* Icon */}
      <motion.div className="mb-6 inline-flex p-3 rounded-lg bg-gray-50 text-primary" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        {icon}
      </motion.div>

      {/* Title */}
      <motion.h3 className="typography-h3 text-heading-primary mb-6" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {title}
      </motion.h3>

      {/* Services List */}
      <motion.ul className="space-y-3" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
        {services.map((service, index) => (
          <motion.li
            key={index}
            className="flex items-start gap-3 typography-body text-gray-600"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
            <span>{service}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default function ITServices() {
  const categories = content.itServices.categories.map(cat => ({
    ...cat,
    icon: iconMap[cat.icon] || <Globe size={24} />
  }));

  return (
    <section id="it-services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          <SectionHeader label={content.itServices.label} />

          <motion.h2 className="typography-h1 text-heading-primary mb-6" variants={itemVariants}>
            {content.itServices.title}
          </motion.h2>

          <motion.div className="max-w-3xl typography-body-lg text-gray-700 space-y-4" variants={itemVariants}>
            {typeof content.itServices.description === 'string' ? (
              <p>{content.itServices.description}</p>
            ) : (
              content.itServices.description.map((para, index) => (
                <p key={index}>{para}</p>
              ))
            )}
          </motion.div>
        </motion.div>

        {/* Category Cards Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              icon={category.icon}
              title={category.title}
              services={category.services}
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div className="text-center flex justify-center w-full " initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants}>
          <motion.div className="p-8 bg-gray-50 border border-gray-200 rounded-lg  !w-full max-w-2xl flex flex-col justify-center items-center " variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.p className="typography-body-lg text-gray-700 mb-6" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {content.itServices.cta_text}
            </motion.p>
            <motion.a href={content.itServices.cta_button_href} className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {content.itServices.cta_button}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
