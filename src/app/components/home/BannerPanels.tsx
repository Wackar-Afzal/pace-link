'use client';

interface PanelProps {
  label: string;
  headline: string;
  buttonText: string;
  imageUrl: string;
  buttonStyle: 'blue' | 'white';
}

const Panel = ({ label, headline, buttonText, imageUrl, buttonStyle }: PanelProps) => {
  return (
    <div className="relative flex-1 overflow-hidden group min-h-[450px] flex">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${imageUrl})`}}
      >
        {/* Blue Overlay */}
        <div className="absolute inset-0 bg-blue-900/70"></div>
      </div>

      {/* Content - Consistent vertical alignment across all panels */}
      <div className="relative z-10 w-full flex flex-col justify-center items-center p-8 text-center" style={{ minHeight: '450px' }}>
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Label - Fixed spacing */}
          <p className="typography-small text-white uppercase tracking-wider">
            {label}
          </p>

          {/* Headline - Fixed spacing, consistent line height */}
          <h2 className="typography-h2 text-white uppercase leading-tight px-4 max-w-md">
            {headline}
          </h2>

          {/* CTA Button - Fixed position, all buttons align at same height */}
          <div className="pt-2">
            <button 
              className={buttonStyle === 'blue' ? 'btn-primary uppercase tracking-wide' : 'btn-white uppercase tracking-wide'}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function BannerPanels() {
  return (
    <div className="relative w-full flex flex-col lg:flex-row">
      {/* Panel 1: Start Earning Now */}
      <Panel
        label="START EARNING NOW"
        headline="A Better MC Partnership for Owner-Operators"
        buttonText="LEARN MORE"
        imageUrl="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80"
        buttonStyle="blue"
      />

      {/* Panel 2: Carrier Services */}
      <Panel
        label="CARRIER SERVICES"
        headline="COUNT ON US."
        buttonText="FIND YOUR SOLUTION"
        imageUrl="https://images.unsplash.com/photo-1601581875462-f2cb8c52e132?w=800&q=80"
        buttonStyle="white"
      />

      {/* Panel 3: Business Setup */}
      <Panel
        label="BUSINESS SETUP"
        headline="Start Your Trucking LLC the Right Way"
        buttonText="GET STARTED"
        imageUrl="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
        buttonStyle="blue"
      />
    </div>
  );
}
