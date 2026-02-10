import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiVideo, FiUser } from 'react-icons/fi';
import Button from './Button';
import VideoPlayer from './VideoPlayer';

const Hero = () => {
  return (
    <section className="relative pb-20 overflow-hidden">
      
      {/* Background Subtle Texture removed to unify with global background */}

      <div className="container mx-auto px-4 lg:px-8 mt-0 max-w-7xl relative z-10">
        
        {/* Floating Pill Banner - Matches Screenshot */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex justify-center mb-10"
        >
          <div className="bg-[#0033CC] text-white px-8 py-4 rounded-b-2xl shadow-lg flex items-center gap-3 text-lg md:text-2xl font-bold tracking-wide">
             <span className="bg-[#FF0000] text-white px-3 py-0.5 rounded text-xs font-bold uppercase animate-pulse shadow-sm">● Live</span>
             <span>No-Skill Trading Masterclass | Jan 10, 2026</span>
          </div>
        </motion.div>

        
        {/* Centered Headlines */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-6xl mx-auto mb-16"
        >
          <h1 className="text-2xl lg:text-4xl font-extrabold text-[#0F172A] leading-snug mb-6 tracking-tight">
            India's Leading SEBI-Registered Analyst Reveals&nbsp;His <br className="hidden lg:block" />
            Secret <span className="text-[#FF0000]">"5-STAR Trading Setup"</span> That Teaches You&nbsp;the <br className="hidden lg:block" />
            exact framework <span className="text-[#0033CC]">Behind Professional Entry and&nbsp;Exit <br className="hidden lg:block" /> Decisions</span> — Explained Live!
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-500 font-medium max-w-3xl mx-auto leading-relaxed">
            Inside This 2-Hour Live Masterclass, You'll See How One AI-powered system that helps identify market patterns most traders miss.
          </p>
        </motion.div>

        {/* Split Section: Left Details, Right Video */}
        <div className="flex flex-col lg:flex-row justify-center items-center gap-12 max-w-6xl mx-auto">
          
          {/* Left: Event Details Box */}
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
             className="w-full max-w-md"
          >
            <div className="relative pl-0 lg:pl-2 text-center lg:text-left">
              {/* Dashed Lines Title Effect - Centered strictly */}
              <div className="flex items-center justify-center gap-4 mb-8">
                 <div className="h-[2px] bg-black w-16 md:w-24"></div>
                 <span className="text-black font-extrabold uppercase tracking-wide text-lg whitespace-nowrap">"Invite Only" 1 Day Event Details</span>
                 <div className="h-[2px] bg-black w-16 md:w-24"></div>
              </div>

              {/* Details Grid - White with blue borders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-w-md mx-auto lg:mx-0">
                {[
                  { label: 'DATE', value: 'Jan 10, 2026' },
                  { label: 'TIME', value: '12:00 PM | 2 Hrs' },
                  { label: 'PLATFORM', value: 'Zoom Meeting' },
                  { label: 'HOST', value: 'Gokul Chhabra' }
                ].map((item, i) => (
                  <div key={i} className="bg-white border border-blue-100 p-2.5 rounded-md flex flex-col items-start shadow-sm hover:shadow-md transition-shadow">
                    <span className="text-blue-700 text-xs font-bold uppercase mb-1">{item.label}</span>
                    <span className="text-slate-900 font-extrabold text-sm md:text-base">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-center lg:justify-start">
                <Button className="w-full max-w-[370px] text-base md:text-lg py-3 bg-gradient-to-b from-[#D00000] to-[#990000] hover:from-[#E60000] hover:to-[#B30000] shadow-2xl shadow-red-600/40 shadow-[inset_0px_1px_0px_rgba(255,255,255,0.4),_inset_0px_-2px_6px_rgba(0,0,0,0.2)] text-white font-bold rounded-xl uppercase tracking-wide flex items-center justify-center gap-3 transform hover:scale-[1.02] transition-all border-t border-red-400">
                  Book Your Seat Now <span className="line-through text-red-200 text-sm font-medium">497</span> <span className="text-white text-xl">99</span> <span className="text-lg">▶</span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right: Video Section */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.4 }}
             className="w-full max-w-[560px]"
          >
            <div className="relative shadow-2xl">
               <VideoPlayer src="https://d1l4umgst7lf1f.cloudfront.net/videos/_36_TRADING_EDIT_V3.mp4" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
