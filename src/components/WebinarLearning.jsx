import React from 'react';
import Button from './Button';

const WebinarLearning = () => {
  const learningPoints = [
    "Master stock market fundamentals, intraday trading, key concepts, and terminologies.",
    "Discover the best stocks for maximum profit, ensuring smart investments.",
    "Learn the perfect timing to buy and sell stocks for consistent profits.",
    "Unlock my 3 insider secrets on trading factors—predict market moves.",
    "Copy my 5 star setup & Set up your trading accounts in just 2 days.",
    "Minimize investment risks and secure your Capital with me on Futures & Options.",
    "Everything you need for a successful Portfolio Management.",
    "How to protect yourself during market crashes and company downfalls."
  ];

  return (
    <section className="relative bg-black pt-16 pb-10 overflow-visible">
      
      {/* Mountain Peak - Ultra-High-Density Ribbed Logic */}
      <div className="absolute top-0 left-0 w-full h-48 overflow-hidden pointer-events-none z-0">
        {[...Array(40)].map((_, i) => (
          <div 
            key={i}
            className="absolute left-0 w-full flex"
            style={{ 
              top: `${i * 1.2}px`, 
              zIndex: i,
              opacity: 0.1 + (i * 0.02)
            }}
          >
            {/* Left Wing with Volume Gradient */}
            <div 
              className="flex-1 h-32 md:h-56 origin-bottom-right"
              style={{ 
                background: i === 39 ? '#000' : `linear-gradient(to left, rgba(${140 + i*3}, ${145 + i*3}, ${155 + i*3}, 1), rgba(${110 + i*3}, ${115 + i*3}, ${120 + i*3}, 1))`,
                transform: 'skewY(-1.8deg)'
              }}
            ></div>
            {/* Right Wing with Volume Gradient */}
            <div 
              className="flex-1 h-32 md:h-56 origin-bottom-left"
              style={{ 
                background: i === 39 ? '#000' : `linear-gradient(to right, rgba(${140 + i*3}, ${145 + i*3}, ${155 + i*3}, 1), rgba(${110 + i*3}, ${115 + i*3}, ${120 + i*3}, 1))`,
                transform: 'skewY(1.8deg)'
              }}
            ></div>
          </div>
        ))}

        {/* Central Spine Glow for Sharpness */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-32 md:h-48 z-50 bg-gradient-to-b from-white/20 via-white/5 to-transparent blur-[1px]"></div>
        
        {/* Soft Shadow Base Overlay */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/40 to-transparent z-40"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        
        <div className="mb-8 pt-4 md:pt-8">
            <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              What You'll Learn <span className="text-[#0033FF]">Inside The Webinar</span>
            </h2>
            <p className="text-slate-300 text-sm md:text-base font-bold leading-relaxed max-w-4xl mx-auto">
                Not theory. Not YouTube clips. A full-day, live immersion where you will:
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto mb-6">
          {learningPoints.map((point, index) => (
            <div 
              key={index} 
              className="bg-white text-slate-900 rounded-xl p-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center text-center font-bold text-sm md:text-base hover:scale-[1.03] transition-transform duration-300 min-h-[70px] border border-white/10"
            >
              {point}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2">
            <Button className="w-full max-w-lg text-base md:text-xl py-6 bg-gradient-to-b from-[#EE0000] to-[#880000] hover:from-[#FF0000] hover:to-[#990000] shadow-[0_15px_50px_rgba(238,0,0,0.6)] text-white font-black rounded-xl tracking-wide transform hover:scale-[1.02] transition-all relative overflow-hidden group border-t border-white/30 uppercase">
                {/* Glossy Polish Shine */}
                <div className="absolute top-0 left-0 w-full h-[45%] bg-gradient-to-b from-white/35 to-transparent pointer-events-none"></div>
                
                <span className="relative z-10 drop-shadow-2xl">
                  Book Your Seat Now Only at <span className="line-through opacity-70 mx-2 text-sm md:text-base">₹497</span> <span className="text-2xl md:text-4xl">₹99</span>
                </span>
            </Button>
            
            <p className="text-white text-base md:text-lg font-extrabold tracking-widest opacity-90">
                <span className="animate-pulse mr-2 text-red-500">HURRY!</span> Limited Seats Available
            </p>
        </div>

      </div>
    </section>
  );
};

export default WebinarLearning;
