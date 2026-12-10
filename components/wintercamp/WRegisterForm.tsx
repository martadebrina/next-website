import React, { useEffect } from 'react';

const TALLY_SRC = 'https://tally.so/embed/xVY7VJ?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

const WRegisterForm: React.FC = () => {
  useEffect(() => {
    const loadEmbeds = () => {
      if (window.Tally) {
        window.Tally.loadEmbeds();
        return;
      }
      document.querySelectorAll<HTMLIFrameElement>('iframe[data-tally-src]:not([src])').forEach((iframe) => {
        iframe.src = iframe.dataset.tallySrc || '';
      });
    };

    if (window.Tally) {
      loadEmbeds();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>('script[src="https://tally.so/widgets/embed.js"]');
    if (existing) {
      existing.addEventListener('load', loadEmbeds);
      existing.addEventListener('error', loadEmbeds);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://tally.so/widgets/embed.js';
    script.onload = loadEmbeds;
    script.onerror = loadEmbeds;
    document.body.appendChild(script);
  }, []);

  return (
    <iframe
      data-tally-src={TALLY_SRC}
      loading="lazy"
      width="100%"
      height="500"
      title="27 Winter Camp Registration"
      style={{ border: 0, display: 'block' }}
    />
  );
};

export default WRegisterForm;
