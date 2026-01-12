import React from 'react';

const CompanyLogo = () => {
    const logos = [
        { name: "Hubspot", url: "https://www.vectorlogo.zone/logos/hubspot/hubspot-ar21.svg" },
        { name: "Segment", url: "https://www.vectorlogo.zone/logos/segment/segment-ar21.svg" },
        { name: "Airbnb", url: "https://www.vectorlogo.zone/logos/airbnb/airbnb-ar21.svg" },
        { name: "Slack", url: "https://www.vectorlogo.zone/logos/slack/slack-ar21.svg" },
        { name: "Intercom", url: "https://www.vectorlogo.zone/logos/intercom/intercom-ar21.svg" }
    ];

    // Double the array for the seamless infinite roll
    const rollingLogos = [...logos, ...logos];

    return (
        <div className="w-full bg-white py-16 border-y border-gray-100 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
                
                {/* Fixed Label - Now with a subtle background glass effect */}
                <div className='shrink-0 px-8 border-l-4 border-blue-600 bg-white/80 backdrop-blur-sm py-2 z-20 sm:text-base text-xl font-bold text-slate-800 text-left leading-tight'>
                    Proud partner at <br /> 
                    <span className="text-blue-600">Hubspot & Segment</span>
                </div>

                {/* Rolling Container */}
                <div className="relative flex overflow-hidden w-full group">
                    {/* The Animation Div */}
                    <div className="flex gap-16 animate-roll grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out">
                        {rollingLogos.map((logo, index) => (
                            <div key={index} className="flex-none flex items-center justify-center w-32 md:w-44">
                                <img 
                                    src={logo.url} 
                                    alt={`${logo.name} logo`} 
                                    className="h-10 md:h-12 w-auto object-contain"
                                    onError={(e) => {
                                        e.target.style.display = 'none'; // Hide broken image
                                        e.target.nextSibling.style.display = 'block'; // Show text fallback
                                    }}
                                />
                                <span className="hidden font-bold text-slate-400 text-lg">{logo.name}</span>
                            </div>
                        ))}
                    </div>

                    {/* Fading Edges to make the "roll" look smoother */}
                    <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-white to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-white to-transparent z-10 pointer-events-none"></div>
                </div>

            </div>
        </div>
    );
}

export default CompanyLogo;