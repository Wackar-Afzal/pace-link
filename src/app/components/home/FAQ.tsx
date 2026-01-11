'use client';

import { useState } from 'react';
import { ChevronUp, ChevronDown, Check } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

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
    <div className="">
      <button
        onClick={onToggle}
        className="w-full py-6 text-left flex items-center gap-4 hover:text-primary transition-colors duration-200"
      >
        {/* Blue circular icon with white dot */}
        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white"></div>
        </div>
        
        <h3 className="typography-h4 text-heading-primary flex-grow text-left">
          {question}
        </h3>
        
        {/* Chevron icon */}
        {isOpen ? (
          <ChevronUp size={20} className="text-primary flex-shrink-0" />
        ) : (
          <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
        )}
      </button>
      
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pb-6 pl-14">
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
        </div>
      </div>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Do I need to sign a contract?",
      answer: [
        "No, we don't require any contracts. We believe in earning your trust through quality service, not binding agreements.",
        "✓ You can start or stop our services at any time",
        "✓ No long-term commitments required",
        "✓ Flexible service terms that work for your business"
      ]
    },
    {
      question: "What is included in the 3-day free trial?",
      answer: [
        "Our 3-day free trial includes full access to all our dispatch services. You'll experience our premium communication, load matching, paperwork handling, and after-hours support.",
        "✓ Full access to all dispatch services",
        "✓ Premium communication and load matching",
        "✓ Paperwork handling and after-hours support",
        "✓ No credit card required"
      ]
    },
    {
      question: "How quickly can you match loads for my fleet?",
      answer: "We move faster than fast. Our dispatchers can match better loads within 1 minute after they're posted. With expertise in all major trucking industry software and TMS systems, we ensure your fleet stays operational and profitable."
    },
    {
      question: "What types of trucks do you dispatch for?",
      answer: [
        "We provide dispatch services for all truck types:",
        "✓ Flatbed/Step Deck",
        "✓ Dry Van",
        "✓ Reefer",
        "✓ Box Trucks",
        "Our services are available through both regular Dispatch and After-Hours Dispatch."
      ]
    },
    {
      question: "How does the MC Partnership program work?",
      answer: [
        "Our MC Partnership program provides owner-operators with a structured, professional environment for stability and growth.",
        "✓ Dispatch coordination and operational support",
        "✓ Carrier focused on compliance and long-term success",
        "✓ Professional environment for stability and growth",
        "We work with drivers who value professionalism and consistency."
      ]
    },
    {
      question: "Can you help me set up my trucking LLC?",
      answer: "Yes! We help drivers set up their trucking LLC from start to finish without confusion or wasted time. Our team assists you throughout the entire business setup process, whether you're starting fresh or restructuring your existing business."
    },
    {
      question: "What IT and digital services do you offer?",
      answer: [
        "We provide comprehensive IT and digital services:",
        "✓ Custom website design & development",
        "✓ Mobile app development",
        "✓ Cloud services and infrastructure",
        "✓ Data analytics and reporting",
        "✓ Security & compliance solutions",
        "Our services are tailored to each client's specific needs."
      ]
    },
    {
      question: "Is after-hours support really available 24/7?",
      answer: "Yes, our after-hours support is available 24/7. Logistics never sleeps, and neither do we. Our dedicated team ensures you always have someone to help, whenever you need it, day or night."
    },
    {
      question: "How do you handle paperwork and documentation?",
      answer: [
        "We take care of all documentation and paperwork effortlessly:",
        "✓ Load documentation handling",
        "✓ Compliance paperwork management",
        "✓ Efficient processing and filing",
        "Our team handles everything efficiently so you can focus on what matters most - your business operations."
      ]
    },
    {
      question: "What makes your pay per mile structure premium?",
      answer: [
        "Our premium pay per mile structure ensures you get maximum value:",
        "✓ Best rate negotiations",
        "✓ Industry expertise and broker relationships",
        "✓ Top-paying loads secured",
        "We leverage our industry expertise and broker relationships to secure top-paying loads for your fleet."
      ]
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20  relative overflow-hidden">
    

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <SectionHeader label="FAQ" />
          <h2 className="typography-h1 text-heading-primary mb-4 text-center">
            Frequently asked questions
          </h2>
          <p className="typography-body-lg text-gray-600">
            Find answers to common questions about our services, processes, and how we work.
          </p>
        </div>

        {/* FAQ Items */}
        <div className=" rounded-lg overflow-hidden bg-white">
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
        </div>
      </div>
    </section>
  );
}
