import React from 'react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const images = [
    "https://algo.dilsetrader.in/assets/Achievment1-md7DyjT9.png",
    "https://algo.dilsetrader.in/assets/Achievment2-BwKY9J24.png",
    "https://algo.dilsetrader.in/assets/Achievment3-BDUs7eTK.png",
    "https://algo.dilsetrader.in/assets/Achievment4-B7DJGXTB.png",
    "https://algo.dilsetrader.in/assets/Achievment5-Dbl3udqW.png",
    "https://algo.dilsetrader.in/assets/Achievment6-BTGCxeAx.png",
    "http://algo.dilsetrader.in/assets/Achievment7-OPEKfBKy.png",
    "https://algo.dilsetrader.in/assets/Achievment8-BVeCXldt.png",
    "https://algo.dilsetrader.in/assets/Achievment10-DRb1ZAQl.png",
    "https://algo.dilsetrader.in/assets/Achievment11-BpvG4pwa.png",
    "https://algo.dilsetrader.in/assets/Achievment12-OjvlcQ32.png",
    "https://algo.dilsetrader.in/assets/Achievment13-By0F39o2.png",
    "https://algo.dilsetrader.in/assets/Achievment14-DmmKzSLy.png",
    "https://algo.dilsetrader.in/assets/Achievment15-BEZ8UXLC.png",
    "https://algo.dilsetrader.in/assets/Achievment16-B1yor9H8.png"
  ];

  return (
    <section className="py-12 overflow-hidden relative">
      <div className="container mx-auto px-4 mb-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0033CC]">Achievements</h2>
      </div>

      <div className="flex overflow-hidden">
        <motion.div 
          className="flex gap-4 flex-nowrap"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 40 
          }}
        >
          {/* Double the array for the alternative (reverse) scroll logic */}
          {[...images, ...images].map((img, index) => (
            <div 
              key={index} 
              className="min-w-[200px] md:min-w-[280px] h-[220px] md:h-[320px] flex-shrink-0 rounded-2xl overflow-hidden shadow-lg border border-slate-100"
            >
              <img 
                src={img} 
                alt={`Achievement ${index + 1}`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </motion.div>
        
        {/* Second scroll for seamless effect if needed, but the first one moving -100% usually needs a duplicate set within the parent. 
            Actually, the standard marquee technique is to have two identical lists moving. 
            The above animate -100% moves the ENTIRE container. If the container width is huge, it works.
            Let's improve the marquee implementation to be smoother.
        */}
      </div>
      


    </section>
  );
};

export default Achievements;
