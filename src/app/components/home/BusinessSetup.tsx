'use client';

import { FileText, Briefcase, CheckCircle, Rocket } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

interface StepProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const StepCard = ({ number, title, description, icon }: StepProps) => {
  return (
    <div className="p-6 border border-gray-200 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white h-full">
 

      {/* Icon */}
      <div className="mb-4 inline-flex p-3 rounded-lg bg-gray-50 text-primary">
        {icon}
      </div>

      {/* Content */}
      <h3 className="typography-h4 text-heading-primary mb-3">
        {title}
      </h3>
      <p className="typography-body text-gray-600">
        {description}
      </p>
    </div>
  );
};

export default function BusinessSetup() {
  const steps = [
    {
      number: 1,
      title: "Initial Consultation",
      description: "We help drivers set up their trucking LLC from start to finish — without confusion or wasted time.",
      icon: <FileText size={24} />
    },
    {
      number: 2,
      title: "Business Setup Process",
      description: "Our team assists you throughout the business setup process so you can focus on becoming operational.",
      icon: <Briefcase size={24} />
    },
    {
      number: 3,
      title: "Customized Guidance",
      description: "Whether you're starting fresh or restructuring, we provide guidance designed for trucking businesses.",
      icon: <CheckCircle size={24} />
    },
    {
      number: 4,
      title: "Launch with Confidence",
      description: "Start your journey as an owner-operator with confidence.",
      icon: <Rocket size={24} />
    }
  ];

  return (
    <section id="business-setup" className="py-20 bg-gray-800 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionHeader 
            label="BUSINESS SETUP" 
            align="center" 
            color="rgba(255, 255, 255, 0.6)" 
            lineMaxWidth="max-w-xs" 
          />
          <h2 className="typography-h1 text-white mb-6">
            Start Your Trucking LLC the Right Way
          </h2>
        </div>

        {/* Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center ">
           <div className="flex flex-col items-center justify-center">
            <p className="typography-body-lg text-white mb-6">
              Ready to start your journey? Let's get your trucking business up and running.
            </p>
            <button className="btn-primary uppercase">
              Begin Setup Process
            </button>
           </div>
        </div>
      </div>
    </section>
  );
}
