import React from 'react';

const WFooter: React.FC = () => (
  <footer className="bg-brand-deep text-white text-center text-[13.5px] leading-[24px] font-normal pt-[80px] pb-[77px] px-6">
    <img src="/wintercamp/wordmark.webp" alt="27 Winter Camp" className="mx-auto h-[44px] w-auto" />
    <p className="mt-[28px]">Hosted by NEXT @ UBC</p>
    <p className="text-white/65">Indonesian Youth Christian Community at UBC</p>
    <p className="mt-[23px]">
      Follow along on Instagram{' '}
      <a href="https://instagram.com/inext.ubc" target="_blank" rel="noreferrer" className="text-brand-sky underline underline-offset-2">
        @inext.ubc
      </a>
    </p>
    <p className="mt-[23px] text-white/55">&copy; {new Date().getFullYear()} NEXT @ UBC. All rights reserved.</p>
  </footer>
);

export default WFooter;
