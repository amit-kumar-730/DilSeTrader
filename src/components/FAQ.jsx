import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

const faqs = [
  {
    q: "Do I need coding experience?",
    a: "No! We provide ready-made Python code and templates. You just need to follow the step-by-step setup guide."
  },
  {
    q: "What is the capital requirement?",
    a: "You can start with as little as ₹10,000 to test the strategies. However, for meaningful returns, we recommend a capital of at least ₹50,000."
  },
  {
    q: "Is the AI Scalper Bot included?",
    a: "Yes, the AI Scalper Bot is included in the Premium Bundle. It helps you identify high-probability scalping opportunities automatically."
  },
  {
    q: "Can I use this for Nifty and BankNifty?",
    a: "Absolutely. Our strategies and the bot are specifically optimized for Indian indices like Nifty, BankNifty, and FinNifty."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Frequently Asked <span className="text-[#0033CC]">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: "Why should I attend this webinar?",
              a: "So that you can learn to earn ₹1,00,000 per month! This webinar is suitable for both beginners and experienced traders looking to enhance their intraday trading skills. Whether you're just starting or aiming to refine your strategies, you'll find valuable tested strategies here."
            },
            {
              q: "Is there a registration fee for the webinar?",
              a: "Yes, there is a small commitment fee of ₹99. This ensures that only serious learners attend and we can provide the best possible experience."
            },
            {
              q: "How do I register for the webinar?",
              a: "Simply click on the 'Book Your Seat' button, fill in your details, and complete the payment. You will receive a confirmation email and WhatsApp message instantly."
            },
            {
              q: "Will the webinar be recorded for later viewing?",
              a: "No, this is a live immersive session. We recommend attending live to get the maximum benefit and ask your questions directly to the mentor."
            }
          ].map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <button 
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#3b82f6] flex-shrink-0"></div>
                  <span className="font-semibold text-slate-900 text-lg">{faq.q}</span>
                </div>
                <div className={`text-slate-700 transition-transform duration-300 ${activeIndex === index ? 'rotate-180' : ''}`}>
                   {/* Custom Arrow Icon similar to screenshot */}
                   <div className="bg-[#1e293b] text-white p-1 rounded-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                   </div>
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 ml-6 pl-6 text-slate-600 leading-relaxed border-l-2 border-slate-100">
                       <span className="text-blue-500 mr-2">▶</span>
                       {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
