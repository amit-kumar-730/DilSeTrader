import React from 'react';
import { FaWhatsapp, FaInstagram, FaBullhorn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-slate-100 pt-2 pb-12">
      <div className="container mx-auto px-4 text-center">
        
        {/* Logo Section */}
        <div className="mb-6 flex flex-col items-center">
            <div className="w-28 h-28 mb-4 flex items-center justify-center rounded-full shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden mt-[-14px]">
                <img 
                    src="https://algo.dilsetrader.in/assets/dilsetraderLogo-C4rcftXu.png" 
                    alt="Dil Se Trader Logo" 
                    className="max-w-full max-h-full object-contain rounded-full"
                />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-wide uppercase">
                DIL SE TRADER
            </h2>
        </div>

        {/* Social Icons */}
        <div className="mb-4">
            <p className="text-slate-500 font-bold mb-4 uppercase text-sm tracking-widest">Follow Us On:</p>
            <div className="flex justify-center gap-6">
                <a href="#" className="w-12 h-12 rounded-full border-2 border-green-500 text-green-500 flex items-center justify-center text-2xl hover:bg-green-500 hover:text-white transition-all duration-300">
                    <FaWhatsapp />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border-2 border-pink-500 text-pink-500 flex items-center justify-center text-2xl hover:bg-pink-500 hover:text-white transition-all duration-300">
                    <FaInstagram />
                </a>
            </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-slate-200 mt-6 pt-6 max-w-4xl mx-auto">
             <h3 className="text-slate-400 font-bold mb-4">Disclaimer</h3>
             <p className="text-slate-400 text-sm leading-relaxed mb-8">
                The Training Programs are designed to teach investors about technical analysis and market psychology by providing various information and material including live cases and examples from the stock market. Such information and material is provided solely for educational and training purposes and does not constitute advice, guarantee, invitation, or recommendation to buy, sell, trade, or invest in any stocks. Trading stocks involves significant risks, and past performance is not indicative of future results.
             </p>
             <hr className="border-slate-200 w-1/2 mx-auto mb-8" />
             <p className="text-slate-400 text-sm">
                © {new Date().getFullYear()} Dil Se Trader All rights reserved.
             </p>
        </div>

        {/* Meta Disclaimer */}
        <div className="mt-8 text-slate-400 text-xs">
            <p>
                This site is not a part of Meta™ Inc. Additionally, this site is not endorsed by Meta™ in any way. All content provided on this page is for informational and promotional purposes only. Results may vary and are not guaranteed. Please review our <a href="#" className="text-blue-500 underline">Privacy Policy</a> and <a href="#" className="text-blue-500 underline">Terms of Service</a> before proceeding.
            </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
