import React from 'react';
import RegisterButton from './RegisterButton';
import { Asterisk } from './icons';

interface WFinalCtaProps {
  onRegisterClick: () => void;
}

const WFinalCta: React.FC<WFinalCtaProps> = ({ onRegisterClick }) => (
  <section className="bg-brand-ice px-6 py-20 lg:py-[110px] flex flex-col items-center text-center">
    <h2 className="display italic font-light text-brand-ink text-[40px] md:text-[56px] lg:text-[66px] leading-[1.15] tracking-[-0.02em] [text-wrap:balance]">
      Come be renewed with us<span className="not-italic text-brand-gold">.</span>
    </h2>
    <p className="mt-5 lg:mt-[22px] flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-brand-navy uppercase text-[11px] lg:text-[13px] tracking-[0.24em] font-medium">
      <span>Feb 13&ndash;15, 2027</span>
      <Asterisk className="w-[13px] h-[13px] text-brand-lime" />
      <span>Kawkawa Camp and Retreat, Hope, BC</span>
    </p>
    <RegisterButton
      onClick={onRegisterClick}
      className="mt-10 lg:mt-[44px] h-[50px] lg:h-[58px] px-[24px] lg:px-[30px] gap-[12px] bg-brand-deep text-white text-[16px] lg:text-[18px] hover:bg-brand-navy"
      arrowClassName="w-[22px] h-[16px]"
    />
  </section>
);

export default WFinalCta;
