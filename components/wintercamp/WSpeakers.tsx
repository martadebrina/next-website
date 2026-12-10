import React from 'react';

const speakers = [
  { name: 'Alex Nanlohy', photo: '/wintercamp/alex.jpeg', position: 'object-[50%_30%]', frame: 'border-brand-sky/50', label: 'text-brand-sky' },
  { name: 'David Maleke', photo: '/wintercamp/david.jpg', position: 'object-[50%_18%]', frame: 'border-brand-gold/60', label: 'text-brand-gold' },
];

const WSpeakers: React.FC = () => (
  <section id="speakers" className="deep-bg relative overflow-hidden pt-20 lg:pt-[110px] pb-20 lg:pb-[120px] px-6">
    <div className="snow-speckle" />
    <div className="relative max-w-[1200px] mx-auto">
      <h2 className="text-center display font-normal text-[#fdf8ec] text-[40px] lg:text-[58px] leading-[1.1] tracking-[-0.02em]">
        Speakers<span className="text-brand-gold">.</span>
      </h2>
      <div className="mt-12 lg:mt-[70px] flex flex-wrap justify-center gap-x-8 md:gap-x-[100px] gap-y-14">
        {speakers.map((s) => (
          <article key={s.name} className="w-[270px] lg:w-[310px]">
            <div className="relative">
              <div className={`absolute inset-0 translate-x-[10px] translate-y-[10px] rounded-[18px] border-2 ${s.frame}`} />
              <img src={s.photo} alt={s.name} className={`relative w-full aspect-square rounded-[18px] object-cover ${s.position}`} />
            </div>
            <h3 className="mt-[28px] display font-normal text-[#fdf8ec] text-[26px] lg:text-[30px] leading-[1.2] tracking-[-0.01em]">
              {s.name}
            </h3>
            <p className={`mt-[4px] text-[13px] uppercase tracking-[0.2em] font-medium ${s.label}`}>Speaker</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WSpeakers;
