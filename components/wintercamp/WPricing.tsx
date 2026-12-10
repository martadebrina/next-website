import React from 'react';
import RegisterButton from './RegisterButton';
import { Asterisk } from './icons';

interface WPricingProps {
  onRegisterClick: () => void;
}

const WPricing: React.FC<WPricingProps> = ({ onRegisterClick }) => (
  <section id="pricing" className="bg-brand-cream px-6 py-20 lg:py-[120px]">
    <p className="text-center text-brand-navy uppercase text-[13px] tracking-[0.24em] font-semibold">Pricing</p>
    <h2 className="mt-3 text-center display font-normal text-brand-ink text-[40px] lg:text-[58px] leading-[1.1] tracking-[-0.02em]">
      Save your spot<span className="text-brand-gold">.</span>
    </h2>
    <div className="mt-12 lg:mt-[60px] flex flex-col md:flex-row justify-center items-center md:items-stretch gap-6 lg:gap-[30px]">
      <div className="relative w-full max-w-[400px] bg-brand-deep rounded-[22px] p-[38px] overflow-hidden shadow-[0_30px_60px_-30px_rgba(20,35,66,.55)]">
        <Asterisk className="absolute -right-[30px] -top-[30px] w-[150px] h-[150px] text-brand-sky/10" strokeWidth={2.6} />
        <span className="inline-flex items-center h-[30px] px-[14px] rounded-full bg-brand-gold text-brand-deep text-[12px] uppercase tracking-[0.18em] font-semibold">
          Early Bird
        </span>
        <p className="mt-[14px] text-brand-sky text-[15px] font-medium">Register by Dec 31, 2026</p>
        <p className="mt-[30px] flex items-baseline gap-[10px] text-[#fdf8ec]">
          <span className="display font-normal text-[80px] leading-none tracking-[-0.03em]">$210</span>
          <span className="text-white/60 text-[13px] tracking-[0.2em] font-semibold">CAD</span>
        </p>
        <RegisterButton
          onClick={onRegisterClick}
          className="mt-[34px] h-[52px] px-[26px] gap-[10px] bg-brand-gold text-brand-deep text-[17px] hover:bg-[#ecca5c]"
        />
      </div>
      <div className="w-full max-w-[400px] bg-white rounded-[22px] p-[38px] border border-brand-navy/15">
        <span className="inline-flex items-center h-[30px] px-[14px] rounded-full bg-brand-ice text-brand-navy text-[12px] uppercase tracking-[0.18em] font-semibold">
          Regular
        </span>
        <p className="mt-[14px] text-brand-navy/80 text-[15px] font-medium">After Dec 31, 2026</p>
        <p className="mt-[30px] flex items-baseline gap-[10px] text-brand-ink">
          <span className="display font-normal text-[80px] leading-none tracking-[-0.03em]">$230</span>
          <span className="text-brand-ink/50 text-[13px] tracking-[0.2em] font-semibold">CAD</span>
        </p>
      </div>
    </div>
  </section>
);

export default WPricing;
