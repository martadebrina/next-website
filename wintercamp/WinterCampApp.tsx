import React, { useState } from 'react';
import WNav from '../components/wintercamp/WNav';
import WHero from '../components/wintercamp/WHero';
import WSpeakersPricing from '../components/wintercamp/WSpeakersPricing';
import WFinalCta from '../components/wintercamp/WFinalCta';
import WFooter from '../components/wintercamp/WFooter';

const WinterCampApp: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const handleRegisterClick = () => setShowForm(true);

  return (
    <div className="w-full text-[#2A2721] overflow-x-hidden">
      <WNav onRegisterClick={handleRegisterClick} />
      <WHero onRegisterClick={handleRegisterClick} />
      <WSpeakersPricing />
      <WFinalCta showForm={showForm} onRegisterClick={handleRegisterClick} />
      <WFooter />
    </div>
  );
};

export default WinterCampApp;
