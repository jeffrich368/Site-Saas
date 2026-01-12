import React from 'react';

const Services = () => {
  const serviceList = [
    {
      title: "UI/UX Strategy",
      desc: "We craft digital experiences that are not only beautiful but conversion-focused and user-centric.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 21l3-2 3 2-.75-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      tag: "Design"
    },
    {
      title: "Full-Stack Dev",
      desc: "Scaling your ideas with robust, clean code using the latest frameworks like React, Next.js, and Node.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      tag: "Development"
    },
    {
      title: "Brand Identity",
      desc: "Helping your business stand out with a cohesive visual language that resonates with your audience.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.172-1.172a4 4 0 115.656 5.656L15 13" />
        </svg>
      ),
      tag: "Branding"
    },
    {
      title: "Growth Marketing",
      desc: "Data-driven strategies to scale your user base and maximize your return on investment.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      tag: "Growth"
    }
  ];

  return (
    <section className="w-full py-16 md:py-32 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12 md:mb-24">
          <div className="max-w-3xl">
            <h2 className="text-purple-600 font-bold text-xs md:text-sm uppercase tracking-[0.2em] mb-3 md:mb-4">
              Our Expertise
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black text-gray-900 leading-tight md:leading-[1.1]">
              Solutions that drive <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-blue-500">real results.</span>
            </h3>
          </div>
          <p className="text-gray-500 text-base md:text-lg max-w-xs lg:text-right font-medium">
            We don't just build features; we build businesses.
          </p>
        </div>

        {/* Services Grid - Stacks on mobile, 2 columns on tablet+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-px bg-transparent md:bg-gray-100 md:border md:border-gray-100 rounded-3xl overflow-hidden">
          {serviceList.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white p-7 sm:p-10 md:p-14 hover:bg-gray-50 transition-all duration-500 relative overflow-hidden rounded-3xl md:rounded-none border border-gray-100 md:border-none"
            >
              {/* Desktop-only hover decor */}
              <div className="hidden md:block absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-purple-50 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700 ease-out opacity-50" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-center md:items-start mb-8 md:mb-12">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-900 text-white rounded-xl md:rounded-2xl flex items-center justify-center group-hover:bg-purple-600 group-hover:rotate-10 transition-all duration-300 shadow-xl shadow-purple-900/10">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 border border-gray-200 px-3 py-1 rounded-full">
                    {service.tag}
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
                  {service.title}
                </h4>
                
                <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mb-6 md:mb-10">
                  {service.desc}
                </p>

                <button className="flex items-center gap-2 font-bold text-sm text-gray-900 group-hover:text-purple-600 transition-all active:scale-95">
                  Learn more
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA for Mobile */}
        <div className="mt-12 md:mt-20 text-center">
          <p className="text-gray-500 font-medium text-sm md:text-base">
            Need a custom solution? <a href="#" className="text-purple-600 font-bold underline decoration-2 underline-offset-4 hover:text-gray-900 transition-colors">Let's talk.</a>
          </p>
        </div>

      </div>
    </section>
  );
};

export default Services;