import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Testimonials = () => {
  const reviews = [
    {
      company: "TechFlow",
      text: "The team delivered a high-performance platform that exceeded our expectations. Their technical expertise is unmatched.",
      author: "Alex Rivera",
      position: "Product Manager",
      color: "bg-orange-100 text-orange-700"
    },
    {
      company: "Aura Design",
      text: "Incredible eye for detail. Our brand identity feels cohesive and truly represents our values.",
      author: "Sofia Chen",
      position: "Creative Director",
      color: "bg-blue-100 text-blue-700"
    },
    {
      company: "Lunar Labs",
      text: "Scaling was a challenge until we partnered with them. The growth strategy was a game-changer.",
      author: "James Wilson",
      position: "CEO",
      color: "bg-green-100 text-green-700"
    },
    {
      company: "Stellar",
      text: "The most seamless UI/UX transition we've ever experienced. Users are staying 40% longer.",
      author: "Maya Patel",
      position: "UX Lead",
      color: "bg-purple-100 text-purple-700"
    }
  ];

  return (
    <section className="w-full py-16 md:py-32 bg-[#FBFBFF] text-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Stacks on Mobile */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-purple-600 font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-3">
              Success Stories
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
              Loved by builders <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-indigo-400">everywhere.</span>
            </h3>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-3">
            <button className="prev-btn w-10 h-10 md:w-12 md:h-12 rounded-full border border-purple-100 bg-white flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-all shadow-sm active:scale-90">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button className="next-btn w-10 h-10 md:w-12 md:h-12 rounded-full border border-purple-100 bg-white flex items-center justify-center text-purple-600 hover:bg-purple-600 hover:text-white transition-all shadow-sm active:scale-90">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>

        {/* Swiper Implementation */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={16}
          slidesPerView={1.1}
          centeredSlides={false}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.prev-btn',
            nextEl: '.next-btn',
          }}
          pagination={{ 
            clickable: true,
            el: '.custom-pagination'
          }}
          breakpoints={{
            640: { 
              slidesPerView: 2,
              spaceBetween: 24 
            },
            1024: { 
              slidesPerView: 3,
              spaceBetween: 30 
            },
          }}
          className="overflow-visible"
        >
          {reviews.map((rev, idx) => (
            <SwiperSlide key={idx} className="h-auto pb-12">
              <div className="group h-full bg-white border border-purple-50 p-6 md:p-10 rounded-4xl md:rounded-[3rem] shadow-lg shadow-purple-100/20 flex flex-col justify-between transition-all duration-500 md:hover:-translate-y-2 md:hover:shadow-2xl">
                <div>
                  <div className="flex items-center gap-1 mb-6 md:mb-10 text-purple-500">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-lg md:text-2xl text-slate-800 leading-snug font-bold mb-8 tracking-tight">
                    “{rev.text}”
                  </p>
                </div>

                <div className="flex items-center gap-3 md:gap-4 pt-6 border-t border-purple-50">
                  <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl ${rev.color} shrink-0 flex items-center justify-center font-black text-base md:text-xl`}>
                    {rev.author[0]}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm md:text-base truncate">{rev.author}</h4>
                    <p className="text-[10px] md:text-sm text-purple-500 font-bold uppercase tracking-tight truncate">
                      {rev.company}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination Dots */}
        <div className="custom-pagination flex justify-center gap-2 mt-4"></div>

      </div>

      <style jsx global>{`
        .custom-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #d8b4fe;
          opacity: 1;
          transition: all 0.3s ease;
          border-radius: 4px;
        }
        .custom-pagination .swiper-pagination-bullet-active {
          width: 24px;
          background: #9333ea;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;