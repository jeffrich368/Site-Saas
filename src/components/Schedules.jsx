import React, { useState } from 'react';

const Schedule = () => {
  const [activeDay, setActiveDay] = useState(1);

  const scheduleData = {
    1: [
      { time: "08:00", duration: "60 min", title: "Registration & Coffee", category: "Social", color: "border-blue-500" },
      { time: "09:30", duration: "90 min", title: "Digital Innovation Summit", category: "Keynote", color: "border-purple-600" },
      { time: "11:00", duration: "45 min", title: "Scaling Frontend Ops", category: "Tech Talk", color: "border-emerald-500" },
      { time: "13:00", duration: "60 min", title: "Lunch Break", category: "Break", color: "border-gray-300" },
    ],
    2: [
      { time: "10:00", duration: "120 min", title: "Advanced React Patterns", category: "Workshop", color: "border-orange-500" },
      { time: "14:00", duration: "60 min", title: "The Future of AI UI", category: "Keynote", color: "border-purple-600" },
    ],
    3: [
      { time: "09:00", duration: "45 min", title: "Cybersecurity 2026", category: "Security", color: "border-red-500" },
      { time: "11:00", duration: "90 min", title: "Product Design Mastery", category: "Design", color: "border-pink-500" },
    ]
  };

  return (
    <section className="w-full py-12 md:py-24 bg-[#F8F9FB] px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="text-center md:text-left">
            <h2 className="text-purple-600 font-bold text-xs md:text-sm uppercase tracking-widest mb-2">Timeline</h2>
            <h3 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">Plan your experience</h3>
          </div>

          {/* Responsive Day Selector - Scrollable on Mobile */}
          <div className="flex bg-gray-200/50 p-1 rounded-xl backdrop-blur-sm overflow-x-auto no-scrollbar max-w-[fit-content] mx-auto md:mx-0">
            {[1, 2, 3].map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`whitespace-nowrap px-5 md:px-6 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-200 ${
                  activeDay === day 
                  ? "bg-white text-gray-900 shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Day 0{day}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Grid System */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {scheduleData[activeDay].map((item, index) => (
            <div 
              key={index} 
              className={`relative bg-white p-5 md:p-6 rounded-2xl border-l-4 ${item.color} shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-xl transition-all duration-300 group`}
            >
              {/* Card Header: Time & Duration */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl md:text-2xl font-black text-gray-900 group-hover:text-purple-600 transition-colors">
                  {item.time}
                </span>
                <span className="text-[10px] font-bold uppercase py-1 px-2 bg-gray-100 text-gray-600 rounded">
                  {item.duration}
                </span>
              </div>
              
              {/* Card Body */}
              <div className="mb-6">
                <p className="text-[10px] md:text-xs font-bold text-purple-600 uppercase mb-1 tracking-wide">
                  {item.category}
                </p>
                <h4 className="text-base md:text-lg font-bold text-gray-800 leading-snug">
                  {item.title}
                </h4>
              </div>

              {/* Action Button */}
              <button className="w-full py-2.5 md:py-2 rounded-lg border border-gray-100 text-xs font-bold text-gray-500 group-hover:bg-gray-900 group-hover:text-white group-hover:border-transparent transition-all active:scale-95">
                Remind Me
              </button>
            </div>
          ))}

          {/* Placeholder for Desktop, hidden on Mobile */}
          <div className="hidden lg:flex border-2 border-dashed border-gray-200 rounded-2xl items-center justify-center p-6 text-gray-400">
            <span className="text-sm font-medium">Next: Q&A Session</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Schedule;