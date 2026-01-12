import React from 'react';
import { Star, ArrowRight, Play } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { fadeIn, staggerContainer, textVariant } from '../utils/motion';

const Hero = () => {
    return (
        <section className='relative min-h-screen flex items-center overflow-hidden 
            bg-[#f8fafc] 
            bg-[radial-gradient(ellipse_at_top_left,var(--tw-gradient-stops))] 
            from-blue-100/50 via-slate-50 to-white'>
            
            {/* Background Glows */}
            <div className='absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/30 blur-[120px] -z-10' />
            <div className='absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-indigo-100/40 blur-[100px] -z-10' />

            <Motion.div 
                variants={staggerContainer(0.1, 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                className='container mx-auto pt-24 md:pt-32 pb-12 md:pb-24 px-4 sm:px-6 lg:px-8'
            >
                <div className='flex flex-col md:flex-row justify-between items-center gap-12 lg:gap-16'>
                    
                    {/* Left Column - Text Content */}
                    <div className='w-full md:w-1/2 space-y-6 md:space-y-8 relative z-10 text-center md:text-left flex flex-col items-center md:items-start'>
                        
                        <Motion.div 
                            variants={textVariant(0.1)}
                            className='flex items-center gap-2 bg-white/80 backdrop-blur-md border border-blue-100 w-fit px-4 py-2 rounded-full shadow-sm'
                        >
                            <Star size={16} className="fill-blue-600 text-blue-600" />
                            <span className='text-xs md:text-sm font-semibold text-blue-800'>Jump Start Your Growth</span>
                        </Motion.div>

                        <div className='space-y-4 md:space-y-6'>
                            <Motion.h1 
                                variants={fadeIn("up", 0.2)}
                                className='text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.2] md:leading-[1.1]'
                            >
                                Build your brand <br className="hidden sm:block" />
                                <Motion.span 
                                    variants={textVariant(0.5)}
                                    className='inline-block bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600'
                                >
                                    faster than ever.
                                </Motion.span>
                            </Motion.h1>

                            <Motion.p 
                                variants={fadeIn("up", 0.3)}
                                className='text-base md:text-lg text-slate-600 max-w-lg leading-relaxed'
                            >
                                The all-in-one platform to manage your projects, collaborate with your team, and scale your business with confidence.
                            </Motion.p>
                        </div>

                        <Motion.div 
                            variants={fadeIn("up", 0.4)}
                            className='flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto'
                        >
                            <button className='w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-lg shadow-blue-200'>
                                Get Started Free <ArrowRight size={20} />
                            </button>
                            <button className='w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold border border-slate-200 bg-white/80 backdrop-blur-sm hover:bg-slate-50 transition-all text-slate-700 active:scale-95'>
                                <Play size={18} fill="currentColor" /> Watch Demo
                            </button>
                        </Motion.div>

                        <Motion.div 
                            variants={fadeIn("up", 0.5)}
                            className='flex items-center gap-4 pt-4'
                        >
                            <div className='flex -space-x-3'>
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className='w-10 h-10 md:w-11 md:h-11 rounded-full border-4 border-white shadow-sm overflow-hidden bg-slate-100'>
                                        <img src={`https://i.pravatar.cc/100?img=${i+25}`} alt="user" />
                                    </div>
                                ))}
                            </div>
                            <div className='text-left'>
                                <p className='text-xs md:text-sm text-slate-900 font-bold'>Join 2,500+ teams</p>
                                <p className='text-xs md:text-sm text-slate-500'>growing with us daily</p>
                            </div>
                        </Motion.div>
                    </div>

                    {/* Right Column - Responsive Three Slab Design */}
                    <Motion.div 
                        variants={staggerContainer(0.2, 0.4)}
                        className='w-full md:w-1/2 relative h-87.5 sm:h-112.5 md:h-150 flex items-center justify-center mt-12 md:mt-0'
                    >
                        {/* Stats Slab (Smallest, behind) */}
                        <Motion.div 
                            variants={fadeIn("right", 0.6)}
                            className='absolute left-2 sm:left-10 md:left-0 top-8 md:top-10 w-32 sm:w-40 md:w-52 h-48 sm:h-64 md:h-80 bg-white rounded-xl md:rounded-2xl shadow-xl overflow-hidden border border-slate-100 -rotate-6 z-10'
                        >
                            <img src="https://images.pexels.com/photos/5900222/pexels-photo-5900222.jpeg?auto=compress&cs=tinysrgb&w=800" className="w-full h-full object-cover" alt="Analytics" />
                        </Motion.div>

                        {/* Primary Dashboard Slab (Center) */}
                        <Motion.div 
                            variants={fadeIn("up", 0.4)}
                            className='absolute top-0 w-48 sm:w-64 md:w-72 h-64 sm:h-80 md:h-112.5 bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border-2 md:border-4 border-white z-20'
                        >
                            <img src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800" className="w-full h-full object-cover" alt="Dashboard" />
                        </Motion.div>

                        {/* Team Slab (Right, front) */}
                        <Motion.div 
                            variants={fadeIn("left", 0.8)}
                            className='absolute right-2 sm:right-10 md:right-0 bottom-8 md:bottom-10 w-36 sm:w-48 md:w-56 h-44 sm:h-56 md:h-72 bg-white rounded-xl md:rounded-2xl shadow-xl overflow-hidden border border-slate-100 rotate-6 z-30'
                        >
                            <img src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800" className="w-full h-full object-cover" alt="Team" />
                        </Motion.div>

                        {/* Floating Badge - Hidden on very small screens to avoid clutter */}
                        <Motion.div 
                            variants={fadeIn("up", 1)}
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className='hidden sm:flex absolute top-1/2 -right-2 md:right-5 bg-indigo-600 text-white px-3 md:px-4 py-1 md:py-2 rounded-lg font-bold shadow-lg z-40 text-xs md:text-sm'
                        >
                            Live Updates
                        </Motion.div>
                    </Motion.div>
                </div>
            </Motion.div>
        </section>
    );
}

export default Hero;