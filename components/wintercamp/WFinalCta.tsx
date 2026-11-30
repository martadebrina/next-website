import React from 'react';
import WRegisterForm from './WRegisterForm';
import { ACCENT } from './theme';

interface WFinalCtaProps {
  showForm: boolean;
  onRegisterClick: () => void;
}

const WFinalCta: React.FC<WFinalCtaProps> = ({ showForm, onRegisterClick }) => {
  return (
    <section id="register" className="px-6 md:px-20 py-16 text-center bg-[#FAF7F1] border-t border-[#E6DFD0]">
      <h2 className="serif text-[26px] md:text-4xl font-medium mb-4 text-[#211F1A]">
        Come be renewed with us.
      </h2>
      <p className="text-[15px] text-[#8A8370] mb-10">
        Feb 14&ndash;16, 2027 &middot; Kawkawa Camp and Retreat, Hope, BC
      </p>

      {showForm ? (
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl border border-[#E6DFD0] overflow-hidden text-left">
          <WRegisterForm />
        </div>
      ) : (
        <button
          onClick={onRegisterClick}
          className="display inline-block text-white text-[17px] font-bold px-9 py-4 rounded-2xl"
          style={{ backgroundColor: ACCENT }}
        >
          Register Now &rarr;
        </button>
      )}
    </section>
  );
};

export default WFinalCta;
