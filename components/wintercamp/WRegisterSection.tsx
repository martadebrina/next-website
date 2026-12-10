import React from 'react';
import WRegisterForm from './WRegisterForm';

const WRegisterSection: React.FC = () => (
  <section id="register" className="bg-brand-cream px-6 py-20 lg:py-[110px] scroll-mt-4">
    <div className="max-w-[720px] mx-auto">
      <p className="text-center text-brand-navy uppercase text-[13px] tracking-[0.24em] font-semibold">Registration</p>
      <h2 className="mt-3 text-center display font-normal text-brand-ink text-[40px] lg:text-[54px] leading-[1.1] tracking-[-0.02em]">
        Register for Winter Camp<span className="text-brand-gold">.</span>
      </h2>
      <div className="mt-10 lg:mt-[50px] bg-white rounded-[22px] border border-brand-navy/10 p-6 md:p-10 shadow-[0_30px_60px_-40px_rgba(20,35,66,.45)]">
        <WRegisterForm />
      </div>
    </div>
  </section>
);

export default WRegisterSection;
