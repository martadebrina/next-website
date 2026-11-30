import React from 'react';
import { ACCENT } from './theme';

interface WNavProps {
  onRegisterClick: () => void;
}

const WNav: React.FC<WNavProps> = ({ onRegisterClick }) => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRegisterClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleScroll(e, '#register');
    onRegisterClick();
  };

  return (
    <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 md:px-20 bg-[#FAF7F1]/90 backdrop-blur-sm border-b border-[#E6DFD0]">
      <a href="#top" onClick={(e) => handleScroll(e, '#top')} className="flex items-center">
        <img src="/wintercamp/wordmark.png" alt="27 Winter Camp" className="h-[34px] w-auto block" />
      </a>

      <div className="hidden sm:flex flex-wrap items-center gap-7">
        <a href="#speakers" onClick={(e) => handleScroll(e, '#speakers')} className="text-sm font-medium text-[#5A5346] hover:text-[#1B7D9E] transition-colors">
          Speakers
        </a>
        <a href="#pricing" onClick={(e) => handleScroll(e, '#pricing')} className="text-sm font-medium text-[#5A5346] hover:text-[#1B7D9E] transition-colors">
          Pricing
        </a>
      </div>

      <a
        href="#register"
        onClick={handleRegisterClick}
        className="display text-white text-[15px] font-bold px-[22px] py-[11px] rounded-xl"
        style={{ backgroundColor: ACCENT }}
      >
        Register Now &rarr;
      </a>
    </nav>
  );
};

export default WNav;
