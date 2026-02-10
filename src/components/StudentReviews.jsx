import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const StudentReviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    { id: 1, image: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Testimonials/(1266+x+1000+size)_Testimonial++-+01.png" },
    { id: 2, image: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Testimonials/(1266+x+1000+size)_Testimonial+-+02.png" },
    { id: 3, image: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Testimonials/(1266+x+1000+size)_Testimonial++-+03.png" },
    { id: 4, image: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Testimonials/(1266+x+1000+size)_Testimonial+.png" },
    { id: 5, image: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Testimonials/(1266+x+1000+size)_Testimonial++-+01.png" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 2500); // 2.5 seconds for a balanced rotation
    return () => clearInterval(timer);
  }, [reviews.length]);

  // Helper to calculate position styles based on activeIndex
  const getPosStyle = (idx) => {
    const total = reviews.length;
    // Calculate relative position (-2 to 2)
    let rel = (idx - activeIndex + total) % total;
    if (rel > 2) rel -= total;

    // Define styles for each position
    const styles = {
      0: { x: '0%', scale: 1.1, opacity: 1, zIndex: 30, blur: '0px' },
      1: { x: '100%', scale: 0.85, opacity: 0.6, zIndex: 20, blur: '2px' },
      2: { x: '180%', scale: 0.7, opacity: 0.3, zIndex: 10, blur: '4px' },
      [-1]: { x: '-100%', scale: 0.85, opacity: 0.6, zIndex: 20, blur: '2px' },
      [-2]: { x: '-180%', scale: 0.7, opacity: 0.3, zIndex: 10, blur: '4px' }
    };

    return styles[rel] || { x: '0%', scale: 0, opacity: 0, zIndex: 0 };
  };

  return (
    <section className="pt-0 pb-4 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        
        <div className="text-center mb-0">
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 leading-tight">
            Have A Look At What People Have To Say About It
          </h2>
          <h3 className="text-xl md:text-3xl font-bold text-[#0033CC]">
            You Could Be The Next...!
          </h3>
        </div>

        <div className="relative h-[240px] md:h-[400px] flex items-center justify-center">
          <div className="relative w-full max-w-[270px] md:max-w-[370px] h-full flex items-center justify-center">
            {reviews.map((review, idx) => {
              const style = getPosStyle(idx);
              const isCenter = style.zIndex === 30;

              return (
                <motion.div 
                  key={review.id}
                  animate={{ 
                    x: style.x,
                    scale: style.scale,
                    opacity: style.opacity,
                    zIndex: style.zIndex,
                  }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  className="absolute w-full"
                >
                  <div className={`
                    bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border border-slate-100 transition-all duration-500
                    ${isCenter ? 'ring-8 ring-blue-500/10 shadow-blue-500/20' : 'filter blur-[1px] md:blur-0'}
                  `}>
                    <img 
                      src={review.image} 
                      alt={`Student Review ${review.id}`} 
                      className="w-full h-auto object-cover" 
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center mt-0">
          <Button className="w-full max-w-sm text-lg py-4 bg-gradient-to-r from-[#EE0000] to-[#880000] hover:from-[#FF0000] hover:to-[#AA0000] shadow-[0_10px_30px_rgba(238,0,0,0.3),inset_0_-4px_8px_rgba(0,0,0,0.3),inset_0_4px_8px_rgba(255,255,255,0.2)] text-white font-bold rounded-xl uppercase tracking-wide transform hover:scale-105 transition-all">
            Join Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default StudentReviews;
