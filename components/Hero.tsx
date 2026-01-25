
import React from 'react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/main.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-900/60 to-blue-800/20"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 pt-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-bold uppercase tracking-[0.2em] mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            New Experience with Christ
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-[1.05] tracking-tight">
            Student Today, <br />
            <span className="text-yellow-400">Leader Tomorrow.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed max-w-2xl font-medium opacity-90">
            Come be part of the journey with us :)
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#schedule" 
              onClick={(e) => handleScroll(e, '#schedule')}
              className="px-10 py-5 bg-yellow-400 hover:bg-yellow-300 text-blue-950 rounded-2xl font-black text-center transition-all shadow-2xl shadow-yellow-400/20 text-lg"
            >
              JOIN OUR FRIDAYS
            </a>
            <a 
              href="#about" 
              onClick={(e) => handleScroll(e, '#about')}
              className="px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-2xl font-bold text-center transition-all text-lg"
            >
              OUR MISSION
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Bouncing Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-yellow-400/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="text-white/10 text-9xl font-black select-none pointer-events-none rotate-90 origin-bottom-right">
          NEXT @ UBC
        </div>
      </div>
    </div>
  );
};

export default Hero;
