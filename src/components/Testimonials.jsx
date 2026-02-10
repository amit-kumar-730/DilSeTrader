import React, { useRef } from 'react';
// eslint-disable-next-line
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const scrollRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Nilesh Nikam",
      role: "Full Time Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/NILESH%20NIKAM.gif"
    },
    {
      id: 2,
      name: "Shivam Yadav",
      role: "Intraday Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/SHIVAM%20YADAV.gif"
    },
    {
      id: 3,
      name: "Rohit",
      role: "Swing Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/ROHIT.gif"
    },
    {
      id: 4,
      name: "Alpesh",
      role: "Intraday Scalper",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/ALPESH.gif"
    },
    {
      id: 5,
      name: "Arshdeep Singh",
      role: "Full Time Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/ARSHDEEP%20DINGH.gif"
    },
    {
      id: 6,
      name: "Ayub",
      role: "Intraday Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/AYUB.gif"
    },
    {
      id: 7,
      name: "Charanpreet Singh",
      role: "Swing Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/CHARANPREET%20SING.gif"
    },
    {
      id: 8,
      name: "Rakesh",
      role: "Intraday Scalper",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/RAKESH.gif"
    },
    {
      id: 9,
      name: "Punith Naik",
      role: "Full Time Trader",
      video: "https://d1l4umgst7lf1f.cloudfront.net/testimonial-gif/PUNITH%20NAIK.gif"
    }
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 300;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        
        <div className="relative max-w-[1020px] mx-auto">
          {/* Navigation Arrows */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-20 z-20 bg-[#0F172A] hover:bg-slate-800 text-white p-3 rounded-full shadow-lg transition-all hidden md:block border border-slate-700"
          >
            <FaChevronLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-20 z-20 bg-[#0F172A] hover:bg-slate-800 text-white p-3 rounded-full shadow-lg transition-all hidden md:block border border-slate-700"
          >
            <FaChevronRight size={24} />
          </button>

          {/* Cards Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((student) => (
              <motion.div 
                key={student.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                data-card="true"
                className="md:min-w-[236px] min-w-[200px] max-w-[260px] h-[510px] bg-[#0F172A] rounded-2xl overflow-hidden cursor-pointer duration-300 snap-center relative group border border-slate-800 shadow-xl flex flex-col"
              >
                  
                {/* --- Top Section: Video/Image (Flex-1 for height) --- */}
                <div className="relative w-full flex-1 overflow-hidden bg-black px-[10px]">
                  <img 
                    src={student.video} 
                    alt={student.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  
                  {/* Top Right Tags Removed */}
                </div>

                {/* --- Bottom Section: Details --- */}
                <div className="relative h-auto bg-[#0F172A] flex flex-col items-center justify-end pb-6 pt-10">
                  
                  {/* Logo Badge (Overlapping) */}
                  <div className="absolute -top-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-green-500 overflow-hidden z-20">
                     <img src="https://algo.dilsetrader.in/assets/dilsetraderLogo-C4rcftXu.png" alt="Dil Se Trader" className="w-full h-full object-cover" />
                  </div>

                  {/* Name & Role */}
                  <h3 className="text-white font-bold text-lg mb-0.5">{student.name}</h3>
                  <p className="text-slate-400 text-sm font-medium">{student.role}</p>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
