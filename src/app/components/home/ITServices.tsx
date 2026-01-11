'use client';

import { Globe, Smartphone, Cloud, BarChart3, Server, Shield } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  services: string[];
}

const CategoryCard = ({ icon, title, services }: CategoryCardProps) => {
  return (
    <div className="p-6 border border-gray-200 rounded-lg hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white h-full">
      {/* Icon */}
      <div className="mb-6 inline-flex p-3 rounded-lg bg-gray-50 text-primary">
        {icon}
      </div>

      {/* Title */}
      <h3 className="typography-h3 text-heading-primary mb-6">
        {title}
      </h3>

      {/* Services List */}
      <ul className="space-y-3">
        {services.map((service, index) => (
          <li
            key={index}
            className="flex items-start gap-3 typography-body text-gray-600"
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
            <span>{service}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default function ITServices() {
  const categories = [
    {
      icon: <Globe size={24} />,
      title: "Web Development",
      services: [
        "Custom website design & development",
        "Business websites for any industry",
        "Mobile-friendly & responsive layouts",
        "Performance optimization & clean structure",
        "Basic SEO-ready setup",
        "Ongoing maintenance & updates"
      ]
    },
    {
      icon: <Smartphone size={24} />,
      title: "Mobile App Development",
      services: [
        "iOS & Android app development",
        "Cross-platform mobile solutions",
        "App design & user experience",
        "App store optimization",
        "Push notifications & analytics",
        "Regular updates & maintenance"
      ]
    },
    {
      icon: <Cloud size={24} />,
      title: "Cloud Services",
      services: [
        "Business email & domain setup",
        "Cloud infrastructure & hosting",
        "Cloud tools & workflow systems",
        "Data backup & disaster recovery",
        "Scalable cloud solutions",
        "Security & compliance management"
      ]
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Data Analytics",
      services: [
        "Business intelligence & reporting",
        "Data visualization dashboards",
        "Predictive analytics solutions",
        "Data organization & management",
        "Performance metrics tracking",
        "Custom analytics solutions"
      ]
    },
    {
      icon: <Server size={24} />,
      title: "Infrastructure & Support",
      services: [
        "Internal system support & troubleshooting",
        "Network setup & management",
        "Server configuration & maintenance",
        "Security best practices implementation",
        "24/7 technical support",
        "System monitoring & optimization"
      ]
    },
    {
      icon: <Shield size={24} />,
      title: "Security & Compliance",
      services: [
        "Data organization & security best practices",
        "SSL certificates & encryption",
        "Security audits & assessments",
        "Compliance management (GDPR, HIPAA, etc.)",
        "Firewall & threat protection",
        "Security training & documentation"
      ]
    }
  ];

  return (
    <section id="it-services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <SectionHeader label="IT & DIGITAL SOLUTIONS" />

          <h2 className="typography-h1 text-heading-primary mb-6">
            IT & Digital Solutions for Modern Businesses
          </h2>

          <div className="max-w-3xl typography-body-lg text-gray-700 space-y-4">
            <p>
              We provide professional IT and digital services to businesses of all types, from startups to established companies. Our solutions are designed to improve efficiency, strengthen digital presence, and support day-to-day operations through reliable and scalable technology.
            </p>
            <p>
              Our services are industry-agnostic and tailored to each client's needs, whether the goal is to build a strong online presence, improve internal systems, or maintain dependable technical infrastructure.
            </p>
          </div>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              icon={category.icon}
              title={category.title}
              services={category.services}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center flex justify-center w-full ">
          <div className="p-8 bg-gray-50 border border-gray-200 rounded-lg  !w-full max-w-2xl flex flex-col justify-center items-center ">
            <p className="typography-body-lg text-gray-700 mb-6">
              Ready to transform your business with cutting-edge technology?
            </p>
            <button className="btn-primary">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
