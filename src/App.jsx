import React from 'react';
import Hero from './components/Hero';
import OfferMarquee from './components/OfferMarquee';
import Instructor from './components/Instructor';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyFooter from './components/StickyFooter';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import TargetAudience from './components/TargetAudience';
import MoneyBackGuarantee from './components/MoneyBackGuarantee';
import ExclusiveBonuses from './components/ExclusiveBonuses';
import StudentReviews from './components/StudentReviews';
import WorkshopAudience from './components/WorkshopAudience';
import Achievements from './components/Achievements';
import DontMissOut from './components/DontMissOut';
import WebinarLearning from './components/WebinarLearning';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 relative">
      {/* Global Hexagonal Background Pattern */}
      <div className="fixed inset-0 opacity-[0.4] pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(3)">
              {/* Main Hexagon with soft fill */}
              <polygon 
                points="25 0 50 10.8 50 32.6 25 43.4 0 32.6 0 10.8" 
                fill="white" 
              />
              {/* Subtle Shadow/Depth effect using a slightly offset darker polygon */}
              <polygon 
                points="25 0.5 49.5 11.3 49.5 32.1 25 42.9 0.5 32.1 0.5 11.3" 
                fill="none" 
                stroke="url(#grad)" 
                strokeWidth="1.5"
                opacity="0.3"
              />
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#000', stopOpacity: 0 }} />
                <stop offset="100%" style={{ stopColor: '#000', stopOpacity: 0.2 }} />
              </linearGradient>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexagons)" />
        </svg>
      </div>

      <main className="relative z-10">
        <Hero />
        <OfferMarquee />
        <Portfolio />
        <Testimonials />
        <OfferMarquee />
        <TargetAudience />
        <MoneyBackGuarantee />
        <ExclusiveBonuses />
        <StudentReviews />
        <OfferMarquee />
        <WorkshopAudience />
        <Achievements />
        <DontMissOut />
        <Instructor />
        <WebinarLearning />
        <FAQ />
      </main>
      <div className="relative z-10">
        <StickyFooter />
        <Footer />
      </div>
    </div>
  );
}

export default App;
