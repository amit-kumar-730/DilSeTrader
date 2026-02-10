import React from 'react';
import { motion } from 'framer-motion';
import { FaRupeeSign, FaChartLine, FaWalking } from 'react-icons/fa';
import Button from './Button';

const TargetAudience = () => {
  const items = [
    {
      id: 1,
      icon: <FaRupeeSign className="text-3xl text-white" />,
      text: "You Want To Become A",
      highlight: "Professional Trader"
    },
    {
      id: 2,
      icon: <FaChartLine className="text-3xl text-white" />,
      text: "You Want To Make",
      highlight: "Consistent Profits",
      suffix: "In The Markets"
    },
    {
      id: 3,
      icon: <FaWalking className="text-3xl text-white" />,
      text: "You Want To Start From The",
      highlight: "Absolute Basics"
    }
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Hexagonal Background Pattern */}

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Headline */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900">
            You Should <span className="text-[#0033CC]">Attend This Webinar If</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] p-6 text-center border border-slate-100 transform hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-4 shadow-lg">
                {item.icon}
              </div>
              <h3 className="text-base md:text-lg text-slate-700 font-medium leading-relaxed">
                {item.text} <br/>
                <span className="text-[#0033CC] font-bold">{item.highlight}</span>
                {item.suffix && <span> {item.suffix}</span>}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
            <Button className="w-full max-w-sm text-lg py-3 bg-gradient-to-b from-[#D00000] to-[#990000] hover:from-[#E60000] hover:to-[#B30000] shadow-2xl shadow-red-600/40 text-white font-bold rounded-full uppercase tracking-wide flex items-center justify-center gap-2 transform hover:scale-105 transition-all">
              Get ENTRY at Just ₹99 <span className="text-xl">➤</span>
            </Button>
        </div>

      </div>
    </section>
  );
};

export default TargetAudience;
