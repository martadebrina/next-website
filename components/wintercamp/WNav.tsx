import React from 'react';
import RegisterButton from './RegisterButton';

interface WNavProps {
  onRegisterClick: () => void;
}

const WNav: React.FC<WNavProps> = ({ onRegisterClick }) => (
  <nav className="relative z-10 w-full max-w-[1428px] mx-auto px-6 pt-6 lg:pt-[53px] flex items-center justify-between">
    <div className="flex items-center">
      <a href="#top" aria-label="27 Winter Camp">
        <img src="/wintercamp/wordmark.webp" alt="27 Winter Camp" className="logo-white h-[30px] lg:h-[36px] w-auto" />
      </a>
      <div className="hidden md:flex items-center ml-[52px] gap-[32px] text-white/90 text-[17px] font-normal">
        <a href="#speakers" className="hover:text-brand-gold transition-colors">Speakers</a>
        <a href="#pricing" className="hover:text-brand-gold transition-colors">Pricing</a>
      </div>
    </div>
    <RegisterButton
      onClick={onRegisterClick}
      className="h-[44px] lg:h-[52px] px-[18px] lg:px-[24px] gap-[10px] bg-brand-gold text-brand-deep text-[15px] lg:text-[17px] hover:bg-[#ecca5c]"
    />
  </nav>
);

export default WNav;
