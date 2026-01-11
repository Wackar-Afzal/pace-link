'use client';

import { Shield, Users, TrendingUp } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

export default function MCPartnership() {
  const features = [
    {
      icon: <Shield size={24} />,
      title: "Structured Environment",
      description: "Professional setting for stability and growth"
    },
    {
      icon: <Users size={24} />,
      title: "Operational Support",
      description: "Dispatch coordination and comprehensive assistance"
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Long-term Success",
      description: "Focus on compliance and sustainable growth"
    }
  ];

  return (
    <section id="mc-leasing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <SectionHeader label="START EARNING NOW" />

          <h2 className="typography-h1 text-heading-primary mb-6">
            A Better MC Partnership for Owner-Operators
          </h2>
        </div>

        {/* Main Content */}
        <div className="mb-12 max-w-4xl">
          <div className="typography-body-lg text-gray-700 space-y-4">
            <p>
              We provide more than just an MC—we provide a structured, professional environment for owner-operators who want stability and growth.
            </p>
            <p>
              Our lease-on program includes dispatch coordination, operational support, and a carrier focused on compliance and long-term success. We carefully work with drivers who value professionalism and consistency.
            </p>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 border border-gray-200 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white"
            >
              <div className="mb-4 inline-flex p-3 rounded-lg bg-gray-50 text-primary">
                {feature.icon}
              </div>
              
              <h3 className="typography-h4 text-heading-primary mb-3">
                {feature.title}
              </h3>
              <p className="typography-body text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
