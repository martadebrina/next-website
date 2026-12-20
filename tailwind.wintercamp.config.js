/** Tailwind config for the /wintercamp page (compiled at build time). */
export default {
  content: ['./wintercamp/**/*.{html,tsx,ts}', './components/wintercamp/**/*.{tsx,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#e4c04a',
          navy: '#30508c',
          deep: '#142342',
          ink: '#1b2944',
          sky: '#78c8e0',
          lime: '#98b800',
          cream: '#faf7f1',
          ice: '#e9eef6',
        },
      },
    },
  },
};
