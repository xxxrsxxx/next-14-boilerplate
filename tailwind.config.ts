import type { Config } from 'tailwindcss';

import preset from './tailwind/preset';

const config: Config = {
  presets: [preset],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {},
    },
  },
  plugins: [],
};
export default config;
