import React from 'react';

const WFooter: React.FC = () => {
  return (
    <footer className="px-6 md:px-20 pt-11 pb-8 bg-[#211F1A]">
      <div className="flex flex-wrap justify-between items-center gap-6 max-w-[1180px] mx-auto mb-6">
        <img src="/wintercamp/wordmark.png" alt="27 Winter Camp" className="h-7 w-auto block" />
        <p className="text-[13px] text-[#9A9484] text-right">
          Hosted by NEXT @ UBC
          <br />
          Indonesian Youth Christian Community at UBC
        </p>
      </div>
      <div className="border-t border-[#332F27] max-w-[1180px] mx-auto pt-5 flex flex-wrap justify-between gap-3">
        <p className="text-[12.5px] text-[#6B6458]">
          &copy; {new Date().getFullYear()} NEXT @ UBC. All rights reserved.
        </p>
        <a
          href="https://instagram.com/inext.ubc"
          target="_blank"
          rel="noreferrer"
          className="text-[12.5px] text-[#6B6458] hover:text-[#9A9484] transition-colors"
        >
          @inext.ubc
        </a>
      </div>
    </footer>
  );
};

export default WFooter;
