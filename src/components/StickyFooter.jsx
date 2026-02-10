import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const StickyFooter = () => {
  // Countdown Timer Logic
  const [time, setTime] = useState({
    hours: 1,
    minutes: 48,
    seconds: 0
  });

  useEffect(() => {
    // Timer interval
    const timer = setInterval(() => {
      setTime(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (val) => val.toString().padStart(2, '0');

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[999] bg-[#E0E7FF] border-t-4 border-blue-600 shadow-[0_-10px_40px_rgba(37,99,235,0.7)] backdrop-blur-sm">
      <div className="container mx-auto px-4 py-2 md:py-3 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
        
        {/* Left Side: Offer Text & Timer */}
        <div className="flex items-center gap-4 md:gap-8">
           <span className="text-black font-extrabold text-lg md:text-2xl tracking-tight">
             Limited Time Offer
           </span>
           <span className="text-[#FF0000] font-mono text-xl md:text-3xl font-bold tracking-widest bg-white/50 px-3 py-1 rounded-md shadow-inner">
             {formatTime(time.hours)} : {formatTime(time.minutes)} : {formatTime(time.seconds)}
           </span>
        </div>

        {/* Right Side: Button */}
        <div className="w-full md:w-auto">
           <Button className="w-full md:w-auto bg-gradient-to-b from-[#EE0000] to-[#990000] hover:from-[#FF0000] hover:to-[#B30000] text-white font-bold py-3 px-6 md:px-10 rounded-xl shadow-[0_4px_15px_rgba(238,0,0,0.4)] transform hover:scale-[1.02] transition-all text-base md:text-xl border-t border-white/20">
              Book Your Seat Now <span className="line-through opacity-70 ml-2 text-xs md:text-sm">₹499</span> ₹99
           </Button>
        </div>

      </div>
    </div>
  );
};

export default StickyFooter;
