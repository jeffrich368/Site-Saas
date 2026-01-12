import React from 'react';
import { Target, Zap, ArrowRight } from 'lucide-react';

const PurposeSection = () => {
  const features = [
    {
      icon: <Target className="w-6 h-6 text-purple-600" />,
      title: "Built for impact",
      description: "We identify and nurture a truly diverse team of designers, developers and marketers to drive real results."
    },
    {
      icon: <Zap className="w-6 h-6 text-red-500" />,
      title: "In sync with you",
      description: "We work the way you do by adapting to your workflows and rhythm, aiming for a seamless integration."
    }
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      {/* Background Decor - Hidden on smallest screens to keep it clean */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none hidden sm:block">
        <div className="absolute -top-24 -left-24 w-72 md:w-96 h-72 md:h-96 bg-purple-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-1/2 -right-24 w-64 md:w-80 h-64 md:h-80 bg-blue-50 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & CTA */}
          <div className="w-full lg:col-span-1 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest text-purple-700 bg-purple-100/60 uppercase mb-4 md:mb-6">
              Achieve More
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Purpose of a convoy is to keep your team safe
            </h2>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We provide the structural support your project needs to navigate complex digital landscapes without slowing down.
            </p>
            
            <div className="mt-8 md:mt-10 flex justify-center lg:justify-start">
              <button className="group flex items-center gap-2 bg-gray-900 text-white px-7 py-3.5 md:px-8 md:py-4 rounded-full font-semibold hover:bg-purple-700 transition-all duration-300 shadow-lg active:scale-95">
                Start your journey
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Features Grid */}
          <div className="w-full lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mt-12 lg:mt-0">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group p-8 md:p-10 rounded-2xl md:rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-purple-50 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default PurposeSection;