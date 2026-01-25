'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Users, DollarSign, X } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import content from '@/data/content.json';
import { fadeInUp, containerVariants, itemVariants } from '@/app/utils/animations';

// Icon map
const iconMap: { [key: string]: React.ReactNode } = {
  Gift: <Gift size={24} />,
  Users: <Users size={24} />,
  DollarSign: <DollarSign size={24} />
};

interface ReferralFormData {
  phone: string;
  usdotNumber: string;
  truckType: string;
}

export default function ReferralPlan() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<ReferralFormData>({
    phone: '',
    usdotNumber: '',
    truckType: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Referral Form Data:', formData);
    // Handle form submission here
    setFormData({ phone: '', usdotNumber: '', truckType: '' });
    setShowModal(false);
  };

  const features = content.referralPlan.features.map(feature => ({
    ...feature,
    icon: iconMap[feature.icon] || <Gift size={24} />
  }));

  return (
    <>
      <section id="referral-plan" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div className="mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
            <SectionHeader label={content.referralPlan.label} />

            <motion.h2 className="typography-h1 text-heading-primary mb-6" variants={itemVariants}>
              {content.referralPlan.title}
            </motion.h2>

            <motion.p className="typography-body-lg text-gray-700 max-w-4xl" variants={itemVariants}>
              {content.referralPlan.description}
            </motion.p>
          </motion.div>

          {/* Feature Cards Grid */}
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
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

          {/* CTA Button */}
          <motion.div className="flex justify-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants}>
            <motion.button
              onClick={() => setShowModal(true)}
              className="btn-primary uppercase tracking-wide"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {content.referralPlan.cta_button}
            </motion.button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {showModal && (
          <motion.div 
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Modal Header */}
              <motion.div 
                className="sticky top-0 bg-white flex items-center justify-between p-6 border-b border-gray-200"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h3 className="typography-h3 text-heading-primary">
                  Join Referral Program
                </h3>
                <motion.button
                  onClick={() => setShowModal(false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  aria-label="Close modal"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={24} className="text-gray-600" />
                </motion.button>
              </motion.div>

              {/* Modal Content */}
              <motion.form 
                onSubmit={handleSubmit} 
                className="p-6 space-y-6"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                {/* Phone Field */}
                <motion.div variants={itemVariants}>
                  <label htmlFor="phone" className="block typography-small text-heading-primary mb-2 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body"
                    required
                  />
                </motion.div>

                {/* USDOT Number Field */}
                <motion.div variants={itemVariants}>
                  <label htmlFor="usdotNumber" className="block typography-small text-heading-primary mb-2 font-medium">
                    USDOT Number
                  </label>
                  <input
                    type="text"
                    id="usdotNumber"
                    name="usdotNumber"
                    value={formData.usdotNumber}
                    onChange={handleInputChange}
                    placeholder="e.g., 1234567"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body"
                    required
                  />
                </motion.div>

                {/* Truck Type Dropdown */}
                <motion.div variants={itemVariants}>
                  <label htmlFor="truckType" className="block typography-small text-heading-primary mb-2 font-medium">
                    Type of Truck
                  </label>
                  <select
                    id="truckType"
                    name="truckType"
                    value={formData.truckType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary typography-body bg-white"
                    required
                  >
                    <option value="">Select a truck type</option>
                    <option value="flatbed">Flatbed / Step Deck</option>
                    <option value="dryvan">Dry Van</option>
                    <option value="reefer">Reefer</option>
                    <option value="boxtruck">Box Truck</option>
                    <option value="hotshot">Hotshot</option>
                  </select>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="w-full btn-primary uppercase tracking-wide py-3"
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Submit Referral
                </motion.button>

                <motion.p className="typography-small text-gray-600 text-center" variants={itemVariants}>
                We'll reach out to confirm your referral details.
                </motion.p>
              </motion.form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
