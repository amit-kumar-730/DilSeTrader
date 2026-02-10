import React from 'react';
import { motion } from 'framer-motion';

const Instructor = () => {
  return (
    <section id="instructor" className="py-20 flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        
        <div className="text-center mb-10">
           <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
             Your <span className="text-[#0033CC]">Coach</span>
           </h2>
        </div>

        <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row items-stretch p-4 md:p-4 gap-8 md:gap-16">
          
          {/* Image Side */}
          <div className="w-full md:w-[40%] flex justify-center items-end">
            <div className="relative w-full max-w-sm h-[350px] md:h-[500px] overflow-hidden rounded-[32px]">
               <img 
                 src="https://algo.dilsetrader.in/assets/sebi-sYNx6rbS.png" 
                 alt="Gokul Chhabra" 
                 className="w-full h-full object-cover object-top"
               />
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-[55%] flex flex-col justify-center py-8 pr-8 md:pr-12 text-left">
            <div className="mb-6">
              <h3 className="text-4xl md:text-6xl font-extrabold text-[#0033CC] mb-3 tracking-tight">
                Gokul Chhabra
              </h3>
              <p className="text-xl md:text-2xl text-slate-700 font-bold">
                Empowering Traders, Transforming Lives
              </p>
            </div>

            <div className="space-y-6 text-slate-800 leading-relaxed text-lg md:text-xl font-medium mb-8">
              <p>
                Meet <span className="font-bold text-slate-950">Gokul Chhabra</span> – SEBI Registered Research Analyst & CEO of Multi-Million Dollar Companies.
              </p>
              <p>
                Gokul is a top-rated financial expert, recognized as a Social Entrepreneur by Godrej at just 27. With an MBA from MDI and a B.Com from Ramjas, he brings deep market insights and a visionary approach to trading and Ed-tech.
              </p>
            </div>

            {/* SEBI Badge */}
            <div className="inline-flex items-center gap-5 bg-gradient-to-br from-[#0A3D2E] to-[#052119] text-white px-8 py-5 rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform cursor-default w-fit border border-white/10">
              <div className="w-14 h-14 flex-shrink-0 bg-white rounded-full flex items-center justify-center p-1.5 shadow-inner">
                <img 
                   src="https://algo.dilsetrader.in/assets/ic_sharp-verified-green-DP7-dilU.svg" 
                   alt="Verified" 
                   className="w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                 <span className="font-bold text-xl leading-tight">SEBI Registered Research Analyst</span>
                 <span className="font-mono text-green-400 font-bold tracking-widest text-lg">INH000014827</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Instructor;
