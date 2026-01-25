'use client';

import { motion } from 'framer-motion';
import content from '@/data/content.json';
import { fadeInUp, imageVariants, cardHoverVariants } from '@/app/utils/animations';

interface PanelProps {
  label: string;
  headline: string;
  buttonText: string;
  buttonHref: string;
  imageUrl: string;
  buttonStyle: 'blue' | 'white';
}

const Panel = ({ label, headline, buttonText, buttonHref, imageUrl, buttonStyle }: PanelProps) => {
  return (
    <motion.div className="relative flex-1 overflow-hidden group min-h-[450px] flex" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${imageUrl})`}}
      >
        {/* Blue Overlay */}
        <div className="absolute inset-0 bg-blue-900/70"></div>
      </div>

      {/* Content - Consistent vertical alignment across all panels */}
      <motion.div className="relative z-10 w-full flex flex-col justify-center items-center p-8 text-center" style={{ minHeight: '450px' }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Label - Fixed spacing */}
          <motion.p className="typography-small text-white uppercase tracking-wider" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {label}
          </motion.p>

          {/* Headline - Fixed spacing, consistent line height */}
          <motion.h2 className="typography-h2 text-white uppercase leading-tight px-4 max-w-md" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {headline}
          </motion.h2>

          {/* CTA Button - Fixed position, all buttons align at same height */}
          <motion.div className="pt-2" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.a 
              href={buttonHref}
              className={buttonStyle === 'blue' ? 'btn-primary uppercase tracking-wide' : 'btn-white uppercase tracking-wide'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {buttonText}
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function BannerPanels() {
  return (
    <motion.div className="relative w-full flex flex-col lg:flex-row" initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {content.bannerPanels.map((panel, index) => (
        <Panel
          key={index}
          label={panel.label}
          headline={panel.headline}
          buttonText={panel.buttonText}
          buttonHref={panel.buttonHref}
          imageUrl={panel.imageUrl}
          buttonStyle={panel.buttonStyle as 'blue' | 'white'}
        />
      ))}
    </motion.div>
  );
}
