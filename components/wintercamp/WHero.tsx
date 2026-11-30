import React from 'react';
import { ACCENT } from './theme';

interface WHeroProps {
  onRegisterClick: () => void;
}

const WHero: React.FC<WHeroProps> = ({ onRegisterClick }) => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRegisterClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleScroll(e, '#register');
    onRegisterClick();
  };

  return (
    <header id="top" className="px-6 md:px-20 pt-12 md:pt-24 pb-18 text-center" style={{ paddingBottom: '72px' }}>
      <img
        src="/wintercamp/wordmark.png"
        alt="27 Winter Camp"
        className="h-16 md:h-24 w-auto block mx-auto mb-8"
      />

      <p className="text-[13px] font-semibold tracking-[0.14em] uppercase mb-[22px]" style={{ color: ACCENT }}>
        Feb 14&ndash;16, 2027 &middot; Kawkawa Camp and Retreat, Hope, BC
      </p>

      <h1 className="serif text-[44px] md:text-[76px] leading-[1.05] font-medium mb-3.5 text-[#211F1A]">
        Renewed.
      </h1>
      <p className="serif italic text-lg md:text-2xl font-normal text-[#5E7400] mb-10">
        Running on grace, and rising again.
      </p>

      <div
        className="max-w-xl mx-auto mb-10 px-7 py-7 text-left rounded-sm border-l-[3px]"
        style={{ borderColor: ACCENT }}
      >
        <p className="serif italic text-lg leading-[1.7] text-[#2A2721] mb-3">
          &ldquo;But those who hope in the LORD will renew their strength. They will soar
          on wings like eagles; they will run and not grow weary, they will walk and
          not be faint.&rdquo;
        </p>
        <p className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[#8A8370]">
          Isaiah 40:31
        </p>
      </div>

      <a
        href="#register"
        onClick={handleRegisterClick}
        className="display inline-block text-white text-[17px] font-bold px-[34px] py-4 rounded-2xl mb-3.5"
        style={{ backgroundColor: ACCENT }}
      >
        Register Now &rarr;
      </a>
      <p className="text-[13px] text-[#8A8370]">
        Hosted by NEXT @ UBC
      </p>
    </header>
  );
};

export default WHero;
