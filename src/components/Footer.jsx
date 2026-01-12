import React from 'react';


const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const links = {
    Company: ['About Us', 'Careers', 'Our Work', 'Contact'],
    Services: ['UI/UX Design', 'Full-Stack Dev', 'Brand Strategy', 'Growth'],
    Support: ['Privacy Policy', 'Terms of Service', 'Cookie Policy']
  };

  return (
    <footer className="w-full bg-[#FBFBFF] pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-purple-100">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-black text-xl">
                SS
              </div>
              <span className="text-xl font-black tracking-tighter text-slate-900">Silver Studios</span>
            </div>
            <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-xs">
              Building digital products that define the next generation of industry leaders.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {['twitter', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white border border-purple-100 flex items-center justify-center text-slate-400 hover:text-purple-600 hover:border-purple-600 hover:shadow-lg hover:shadow-purple-200/50 transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current mask-social" /> {/* Replace with actual icons */}
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                     <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="flex flex-col gap-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
                {title}
              </h4>
              <ul className="flex flex-col gap-4">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-600 font-medium hover:text-purple-600 transition-colors text-sm md:text-base">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-purple-50 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-slate-400 text-xs font-bold tracking-tight">
            © {currentYear} Agency Inc. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;