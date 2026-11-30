import React from 'react';
import { ACCENT } from './theme';

const speakers = [
  { name: 'Alex Nanlohy', photo: '/wintercamp/alex.jpeg' },
  { name: 'David Maleke', photo: '/wintercamp/david.png' },
];

const pricing = [
  { tier: 'Early Bird', detail: 'Register by Dec 31, 2026', price: '$210' },
  { tier: 'Regular', detail: 'After Dec 31, 2026', price: '$230' },
];

const WSpeakersPricing: React.FC = () => {
  return (
    <section className="px-6 md:px-20 py-18 bg-[#F3EFE4]" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
      <div className="grid md:grid-cols-2 gap-14 max-w-[1100px] mx-auto">
        <div id="speakers">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase mb-6" style={{ color: ACCENT }}>
            Speakers
          </p>
          <div className="flex flex-col gap-8">
            {speakers.map((s) => (
              <div key={s.name} className="flex gap-5 items-center">
                <img
                  src={s.photo}
                  alt={s.name}
                  className="w-20 h-20 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <h3 className="serif text-[22px] font-medium mb-1 text-[#211F1A]">{s.name}</h3>
                  <p className="text-sm text-[#8A8370]">Speaker</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="pricing">
          <p className="text-[13px] font-semibold tracking-[0.14em] uppercase mb-6" style={{ color: ACCENT }}>
            Pricing
          </p>
          <div className="flex flex-col gap-3.5">
            {pricing.map((p) => (
              <div
                key={p.tier}
                className="flex items-center justify-between gap-4 bg-white border border-[#E6DFD0] rounded-2xl px-6 py-5"
              >
                <div>
                  <h3 className="serif text-[17px] font-medium mb-1 text-[#211F1A]">{p.tier}</h3>
                  <p className="text-[12.5px] text-[#8A8370]">{p.detail}</p>
                </div>
                <p className="serif text-[26px] font-medium text-[#211F1A] whitespace-nowrap">
                  {p.price} <span className="text-[13px] font-normal text-[#8A8370]">CAD</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WSpeakersPricing;
