import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section className="w-full py-12 md:py-24 bg-[#F8F7FF] px-4 sm:px-6 lg:px-8" id='newsletter'>
      <div className="max-w-5xl mx-auto">
        {/* Main Card - Responsive Corners and Padding */}
        <div className="relative overflow-hidden bg-white border border-purple-100 rounded-4xl md:rounded-[4rem] p-6 sm:p-10 md:p-20 shadow-xl shadow-purple-200/30">
          
          {/* Decorative Glows - Hidden on small screens to reduce noise */}
          <div className="hidden sm:block absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-60" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-16">
            
            {/* Content Side - Centered on Mobile */}
            <div className="text-center lg:text-left max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 mb-4 md:mb-6">
                <span className="flex h-2 w-2 rounded-full bg-purple-600 animate-pulse" />
                <span className="text-purple-600 text-[10px] font-bold uppercase tracking-widest">Weekly Insights</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1] mb-4 md:mb-6">
                Stay ahead of the <span className="text-purple-600 italic">curve.</span>
              </h2>
              
              <p className="text-slate-500 font-medium text-sm md:text-lg">
                Get a weekly dose of design inspiration and development tips delivered straight to your inbox.
              </p>
            </div>

            {/* Form Side - Full width on Mobile */}
            <div className="w-full max-w-md">
              {status === 'success' ? (
                <div className="bg-green-50 border border-green-100 p-6 md:p-8 rounded-3xl text-center">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-1">Success!</h4>
                  <p className="text-slate-500 text-sm">You're now on the list.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="w-full">
                  {/* Form Layout: Stacks on small screens, Inline on large */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="grow px-6 py-4 rounded-xl md:rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-400 transition-all placeholder:text-slate-400 font-medium text-base"
                    />
                    <button 
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full sm:w-auto px-8 py-4 rounded-xl md:rounded-2xl bg-purple-600 text-white font-black text-xs md:text-sm uppercase tracking-widest hover:bg-purple-700 active:scale-95 transition-all disabled:opacity-70"
                    >
                      {status === 'loading' ? '...' : 'Subscribe'}
                    </button>
                  </div>
                  
                  {/* Trust Badge - Small and Centered */}
                  <div className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-[10px] md:text-xs font-bold text-slate-400">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span>Unsubscribe anytime. Your data is safe.</span>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;