import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import VideoPlayer from './VideoPlayer';

const Portfolio = () => {
  const thumbnail = "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/PROOF+1.png";

  const proofs = [
    {
      id: 1,
      title: "AI BUY/SELL SIGNAL",
      subtitle: "(Only High Probability Trending Moves)",
      label: "PROOF 1",
      video: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Proof1_10mb.mp4",
      thumbnail: thumbnail
    },
    {
      id: 2,
      title: "OPTIONS SCALPING BOT NIFTY",
      subtitle: "SENSEX | BANKNIFTY",
      label: "PROOF 2",
      video: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Proof1_10mb.mp4",
      thumbnail: thumbnail
    },
    {
      id: 3,
      title: "BTST VIP Signal",
      subtitle: "- Best for 3:20 Setups!",
      label: "PROOF 3",
      video: "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/Proof1_10mb.mp4",
      thumbnail: thumbnail,
      isCenter: true
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Hexagonal Background Pattern */}

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] inline-block relative">
            Gokul's Portfolio
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-[#0F172A] rounded-full"></div>
          </h2>
        </div>

        <div className="max-w-[980px] mx-auto">
          {/* Grid Layout: 2 Top, 1 Bottom Center */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {proofs.slice(0, 2).map((proof) => (
              <PortfolioCard key={proof.id} proof={proof} />
            ))}
          </div>
          
          <div className="flex justify-center mb-12">
            <div className="w-full max-w-[474px]">
              <PortfolioCard proof={proofs[2]} />
            </div>
          </div>

          <div className="flex justify-center">
            <Button className="w-full max-w-[550px] text-xl py-6 bg-gradient-to-b from-[#D00000] to-[#990000] hover:from-[#E60000] hover:to-[#B30000] shadow-2xl shadow-red-600/40 shadow-[inset_0px_1px_0px_rgba(255,255,255,0.4),_inset_0px_-2px_6px_rgba(0,0,0,0.2)] text-white font-bold rounded-xl uppercase tracking-widest transform hover:scale-105 transition-all border-t border-red-400">
              Join Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const PortfolioCard = ({ proof }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative group"
  >
    {/* Card Container with Gradient Border from Screenshot */}
    <div className="relative rounded-2xl p-[12px] bg-[linear-gradient(257deg,_rgb(178,207,240)_0%,_rgb(6,83,146)_35%,_rgb(4,0,43)_100%)] shadow-[0px_10px_40px_-10px_rgba(0,100,255,0.5)] transition-all duration-500 hover:scale-105">
      
      {/* Video Content Wrapper (Inner dark bg) */}
      <div className="rounded-xl overflow-hidden bg-slate-900 aspect-video relative">
        <VideoPlayer src={proof.video} autoPlay={false} thumbnail={proof.thumbnail || "https://algotradingbucketassest.s3.ap-south-1.amazonaws.com/PROOF+1.png"} />
        
        {/* Overlay Text (Conditional: Hide if playing? video player usually handles its own overlay, 
            but this text is outside the video player component's thumbnail logic?
            Actually, if I put this overlay ON TOP of the video player, it might block the play button.
            I should probably move this text inside the VideoPlayer OR make it pointer-events-none (it is).
            But if it's over the thumbnail, it might look cluttered with the text + play button + thumbnail text.
            The user said "thumbnail ise use karo" implying the thumbnail HAS the text?
            The thumbnail URL is "PROOF+1.png". Let's assume it might have text or just be an image.
            If the thumbnail acts as the cover, I should probably hide the HTML text overlay when not playing?
            Or keep it. User didn't ask to remove text. 
            However, click event is on VideoPlayer's thumbnail overlay. If this overlay is on top, click might be blocked.
            I need to make sure this overlay allows clicks or pass clicks through. `pointer-events-none` is there. OK.
        */}

        {/* Proof Badge */}

      </div>
    </div>
  </motion.div>
);

export default Portfolio;
