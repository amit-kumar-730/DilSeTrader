import React from 'react';
import Button from './Button';

const DontMissOut = () => {
  return (
    <section className="py-12 relative overflow-hidden">
      {/* Top Border - Full Width */}
      <div className="w-full border-t-2 border-slate-800 border-dashed mb-8 opacity-80"></div>

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0033CC]">
            Don't Miss Out!
          </h2>

          <p className="text-3xl md:text-3xl font-bold text-slate-900 max-w-4xl mx-auto leading-tight mb-5 px-2">
            Secure Your Seat for Exclusive No-Skill TRADING MASTERCLASS To Build strong market understanding using AI-powered tools.
          </p>

          <div className="flex justify-center pb-2">
            <Button className="w-full max-w-2xl text-lg md:text-2xl py-6 bg-gradient-to-b from-[#EE0000] to-[#880000] hover:from-[#FF0000] hover:to-[#990000] shadow-[0_10px_40px_rgba(200,0,0,0.6)] text-white font-bold rounded-[75px] tracking-wide transform hover:scale-[1.02] transition-all relative overflow-hidden group border-t border-white/30">
               {/* Strong Glossy Shine */}
               <div className="absolute top-0 left-0 w-full h-[45%] bg-gradient-to-b from-white/40 to-transparent pointer-events-none"></div>
               <span className="relative z-10 drop-shadow-md">Book Your Seat</span>
            </Button>
          </div>

          <p className="text-lg md:text-xl text-slate-900 font-bold italic font-serif">
            Hurry Up! Limited Seats Left
          </p>
        </div>
      </div>

      {/* Bottom Border - Full Width */}
      <div className="w-full border-t-2 border-slate-800 border-dashed mt-8 opacity-80"></div>
    </section>
  );
};

export default DontMissOut;
