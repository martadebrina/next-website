import React from 'react';
import WNav from './WNav';
import WLandscape from './WLandscape';
import RegisterButton from './RegisterButton';
import { Asterisk } from './icons';

interface WHeroProps {
  onRegisterClick: () => void;
}

const WHero: React.FC<WHeroProps> = ({ onRegisterClick }) => (
  <header id="top" className="hero-sky grain relative overflow-hidden h-[860px] md:h-[980px] lg:h-[1120px]">
    <div className="snowfall" />
    <WLandscape />
    <WNav onRegisterClick={onRegisterClick} />

    <div className="relative z-10 flex flex-col items-center text-center px-6 mt-16 lg:mt-[112px]">
      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-white/90 uppercase text-[11px] md:text-[13px] tracking-[0.24em] font-medium">
        <span>Feb 14&ndash;16, 2027</span>
        <Asterisk className="w-[13px] h-[13px] text-brand-sky" />
        <span>Kawkawa Camp and Retreat, Hope, BC</span>
      </p>

      <h1 className="relative mt-5 lg:mt-[22px] display display-xl font-medium text-[#fdf8ec] text-[96px] md:text-[150px] lg:text-[196px] leading-[0.95] tracking-[-0.035em]">
        Renewed<span className="text-brand-gold">.</span>
        <svg className="absolute left-[6%] -bottom-[0.1em] w-[62%] h-auto" viewBox="0 0 300 30" fill="none" aria-hidden="true">
          <path d="M6 20 C 40 6, 72 6, 104 17 S 168 31, 200 16 S 262 5, 294 15" stroke="#78c8e0" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </h1>

      <p className="mt-10 lg:mt-[52px] display italic font-light text-white text-[22px] md:text-[28px] lg:text-[34px] leading-[1.3]">
        Running on grace, and rising again.
      </p>

      <RegisterButton
        onClick={onRegisterClick}
        className="mt-10 lg:mt-[50px] h-[50px] lg:h-[58px] px-[24px] lg:px-[30px] gap-[12px] bg-brand-gold text-brand-deep text-[16px] lg:text-[18px] hover:bg-[#ecca5c] shadow-[0_10px_30px_-10px_rgba(16,29,56,.6)]"
        arrowClassName="w-[22px] h-[16px]"
      />
      <p className="mt-5 text-white/80 text-[14px] font-normal">Hosted by NEXT @ UBC</p>
    </div>
  </header>
);

export default WHero;
