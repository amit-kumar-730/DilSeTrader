import React from 'react';
import Button from './Button';
import { FiCheckCircle } from 'react-icons/fi';

const MoneyBackGuarantee = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Hexagonal Background Pattern */}

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-4 items-center max-w-5xl mx-auto">
          
          {/* Left Content */}
          <div className="text-left">
            <h4 className="text-[#0033CC] font-bold text-xl md:text-2xl mb-2">No Questions Asked!</h4>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              100% Money Back Guarantee
            </h2>
            
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              If you are unhappy with the Webinar because we couldn't teach you anything new, you may qualify for our <span className="font-bold text-slate-800">100% money back guarantee</span> and get a full refund within 7 days of your purchase as per our Refund Policy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 text-slate-700 font-bold">
              <div className="flex items-center gap-2">
                <FiCheckCircle className="text-[#B38B5D] text-xl" /> 100% Refund Available |
              </div>
              <div className="flex items-center gap-2">
                <FiCheckCircle className="text-[#B38B5D] text-xl" /> 7 Day Refund Policy
              </div>
            </div>

            <Button className="w-full h-auto py-3 bg-gradient-to-b from-[#D00000] to-[#990000] hover:from-[#E60000] hover:to-[#B30000] text-white rounded-[75px] shadow-2xl flex flex-col items-center justify-center transition-transform transform hover:scale-105 border-4 border-red-500/20">
               <span className="text-xl font-bold opacity-90 leading-tight">Get</span>
               <span className="text-4xl font-black uppercase tracking-wide leading-none shadow-sm">ENTRY</span>
               <span className="text-xl font-bold opacity-90 leading-tight">At Just</span>
               <span className="text-6xl font-black leading-none drop-shadow-md text-yellow-50">₹49</span>
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center md:justify-start pl-4">
            <div className="relative w-full">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white w-full">
                 <img 
                   src="https://algo.dilsetrader.in/assets/gokul_sir-BKBWMiUC.png" 
                   alt="Gokul Sir" 
                   className="w-full object-cover"
                 />
              </div>
               
               {/* Badge Overlay */}
               <div className="absolute -top-12 -right-8 w-32 h-32 md:w-40 md:h-40 z-20">
                 <img 
                   src="https://algo.dilsetrader.in/assets/badge_green-DY9PYqHr.png" 
                   alt="Money Back Guarantee" 
                   className="w-full h-full object-contain drop-shadow-xl animate-spin-slow"
                 />
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MoneyBackGuarantee;
