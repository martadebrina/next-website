import React from 'react';
import { Asterisk } from './icons';

const WScripture: React.FC = () => (
  <section className="bg-brand-cream px-6 pt-10 lg:pt-[60px] pb-24 lg:pb-[150px]">
    <figure className="max-w-[920px] mx-auto text-center">
      <img src="/wintercamp/wordmark.webp" alt="27 Winter Camp" className="mx-auto w-[260px] md:w-[340px] lg:w-[400px] h-auto" />
      <div className="mt-12 lg:mt-[68px] flex items-center justify-center gap-3" aria-hidden="true">
        <span className="w-[48px] h-[2px] rounded-full bg-brand-gold" />
        <Asterisk className="w-[18px] h-[18px] text-brand-sky" strokeWidth={3} />
        <span className="w-[48px] h-[2px] rounded-full bg-brand-lime" />
      </div>
      <blockquote className="mt-10 lg:mt-[44px] display italic font-light text-brand-ink text-[26px] md:text-[34px] lg:text-[42px] leading-[1.32] tracking-[-0.01em] [text-wrap:balance]">
        &ldquo;But those who hope in the{' '}
        <span className="not-italic font-normal [font-variant:small-caps] tracking-[0.04em]">Lord</span> will renew
        their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not
        be faint.&rdquo;
      </blockquote>
      <figcaption className="mt-8 lg:mt-[34px] text-brand-navy uppercase text-[13px] lg:text-[14px] tracking-[0.24em] font-semibold">
        Isaiah 40:31
      </figcaption>
    </figure>
  </section>
);

export default WScripture;
