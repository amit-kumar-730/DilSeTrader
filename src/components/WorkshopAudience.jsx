import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { 
  FaBriefcase, 
  FaGraduationCap, 
  FaChartLine, 
  FaBuilding, 
  FaLandmark, 
  FaUser, 
  FaWallet, 
  FaHandshake, 
  FaSearch, 
  FaDollarSign, 
  FaCogs, 
  FaUsers,
  FaInfoCircle
} from 'react-icons/fa';

const WorkshopAudience = () => {
  const audienceList = [
    { icon: <FaBriefcase size={20} />, label: "Job Professional" },
    { icon: <FaGraduationCap size={20} />, label: "Beginners" },
    { icon: <FaChartLine size={20} />, label: "Investors" },
    { icon: <FaBuilding size={20} />, label: "Business Man" },
    { icon: <FaLandmark size={20} />, label: "Stock Broker" },
    { icon: <FaUser size={20} />, label: "Beginner Stock Trader" },
    { icon: <FaWallet size={20} />, label: "Financial Advisor" },
    { icon: <FaHandshake size={20} />, label: "Investment Advisor" },
    { icon: <FaSearch size={20} />, label: "Research Analyst" },
    { icon: <FaDollarSign size={20} />, label: "Hedge Fund Manager" },
    { icon: <FaCogs size={20} />, label: "Operation Manager" },
    { icon: <FaUsers size={20} />, label: "Investors" }
  ];

  return (
    <section className="pt-16 pb-6 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        
        <div className="text-center mb-6">
          <h2 className="text-xl md:text-3xl font-bold text-slate-900">
            Who This <span className="text-[#0033CC]">Workshop</span> Is For?
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {audienceList.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-50/100 border border-blue-150 rounded-lg p-3 flex items-center gap-3 shadow-sm transition-transform cursor-default"
            >
              <div className="text-slate-700 bg-transparent">
                {item.icon}
              </div>
              <span className="font-bold text-slate-800 text-sm md:text-base">{item.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Info Box */}
        <div className="max-w-5xl mx-auto bg-blue-100/50 rounded-lg p-4 flex items-center justify-center gap-3 text-center mb-6 border border-blue-200">
           <FaInfoCircle className="text-black text-xl flex-shrink-0" />
           <span className="font-bold text-slate-900 text-sm md:text-base">
             Anyone Who Is Interested In Stock Market Trading & Making Money In Trading
           </span>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Button className="w-full max-w-2xl text-lg md:text-xl py-5 bg-gradient-to-b from-[#D00000] to-[#990000] hover:from-[#E60000] hover:to-[#B30000] shadow-[0_10px_30px_rgba(208,0,0,0.4)] text-white font-bold rounded-xl tracking-wide transform hover:scale-[1.02] transition-all">
            Book Your Seat Now Only at <span className="line-through opacity-70 mx-2">₹497</span> <span className="text-2xl">₹99</span>
          </Button>
        </div>

      </div>
    </section>
  );
};

export default WorkshopAudience;
