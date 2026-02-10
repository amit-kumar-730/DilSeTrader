import React from 'react';
import { motion } from 'framer-motion';

const OfferMarquee = () => {
  // Hardcoded time or dynamic, but for a scrolling marquee, a static representation often looks cleaner 
  // unless we want to sync multiple timers. 
  // Per screenshot: "01:59:47"
  const timerText = "01:59:47";

  const content = (
    <div className="flex items-center gap-4 mx-8">
       <span className="text-white font-bold text-sm">Offer Expires In <span className="text-[#FF0000] font-mono">{timerText}</span></span>
       <span className="text-blue-400 font-bold text-sm uppercase tracking-wider">Limited Time Offer</span>
       <span className="text-slate-200 font-medium text-sm">Sign Up Now And Get 50% Discount + Free E-Book + Free Consultation Call.</span>
    </div>
  );

  return (
    <section className="bg-black py-[10px] overflow-hidden relative z-20">
      <div className="flex overflow-hidden whitespace-nowrap">
        <motion.div 
          className="flex flex-nowrap"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 120 // Even slower speed
          }}
        >
          {/* Repeat content multiple times to ensure seamless loop on wide screens */}
          {Array(10).fill(content).map((item, index) => (
            <React.Fragment key={index}>
              {item}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OfferMarquee;
