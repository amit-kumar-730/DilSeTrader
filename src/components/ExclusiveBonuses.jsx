import React from 'react';
import Button from './Button';

const ExclusiveBonuses = () => {
  const bonuses = [
    { id: 1, title: "Advanced Market Analysis Setup", image: "https://algo.dilsetrader.in/assets/bonuses5-DpabwQHI.png" },
    { id: 2, title: "Relative Strength Index (RSI) Magic", image: "https://algo.dilsetrader.in/assets/bonuses3-V29gOGvj.png" },
    { id: 3, title: "Professional Charts Templates", image: "https://algo.dilsetrader.in/assets/bonuses6-76FK7EZu.png" },
    { id: 4, title: "Entry-Exit Roadmap for Traders", image: "https://algo.dilsetrader.in/assets/bonuses2-D2XZcWVF.png" },
    { id: 5, title: "Backtesting Free Tool", image: "https://algo.dilsetrader.in/assets/bonuses4-HGNSBRFU.png" },
    { id: 6, title: "FREE Bonuses Worth ₹50,000!", image: "https://algo.dilsetrader.in/assets/bonuses1-BtfpIhyh.png" }
  ];

  return (
    <section className="relative pt-16 pb-0 overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-[#0033CC]">Exclusive Bonuses</h2>
        </div>

        <div className="max-w-6xl mx-auto border-t border-l border-slate-300 border-dotted">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {bonuses.map((bonus) => (
              <div 
                key={bonus.id} 
                className="p-6 flex flex-col items-center text-center border-b border-r border-slate-300 border-dotted"
              >
                <div className="w-64 h-40 mb-6 flex items-center justify-center overflow-hidden">
                  <img 
                    src={bonus.image} 
                    alt={bonus.title} 
                    className="max-w-full max-h-full object-contain drop-shadow-md hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900">{bonus.title}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <Button className="w-full max-w-lg text-2xl py-5 bg-gradient-to-b from-[#D00000] to-[#990000] hover:from-[#E60000] hover:to-[#B30000] shadow-xl text-white font-bold rounded-lg uppercase tracking-wide transform hover:scale-105 transition-all">
            Join Now
          </Button>
        </div>

      </div>
    </section>
  );
};

export default ExclusiveBonuses;
