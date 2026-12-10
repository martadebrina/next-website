import React, { useEffect, useState } from 'react';
import WHero from '../components/wintercamp/WHero';
import WScripture from '../components/wintercamp/WScripture';
import WSpeakers from '../components/wintercamp/WSpeakers';
import WPricing from '../components/wintercamp/WPricing';
import WFinalCta from '../components/wintercamp/WFinalCta';
import WRegisterSection from '../components/wintercamp/WRegisterSection';
import WFooter from '../components/wintercamp/WFooter';

const WinterCampApp: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [scrollRequest, setScrollRequest] = useState(0);

  const handleRegisterClick = () => {
    setShowForm(true);
    setScrollRequest((n) => n + 1);
  };

  // The form section only exists after showForm flips, so scroll once it has rendered.
  useEffect(() => {
    if (scrollRequest) {
      document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollRequest]);

  return (
    <div className="w-full overflow-x-hidden">
      <WHero onRegisterClick={handleRegisterClick} />
      <WScripture />
      <WSpeakers />
      <WPricing onRegisterClick={handleRegisterClick} />
      <WFinalCta onRegisterClick={handleRegisterClick} />
      {showForm && <WRegisterSection />}
      <WFooter />
    </div>
  );
};

export default WinterCampApp;
