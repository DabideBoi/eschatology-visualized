import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette from reference designs
        olive: {
          DEFAULT: '#556B2F',
          light: '#6B8E23',
          dark: '#3D4F22',
        },
        forest: {
          DEFAULT: '#228B22',
          light: '#32CD32',
          dark: '#006400',
        },
        crimson: {
          DEFAULT: '#8B0000',
          light: '#B22222',
          dark: '#660000',
        },
        royal: {
          DEFAULT: '#4169E1',
          light: '#6495ED',
          dark: '#00008B',
        },
        teal: {
          DEFAULT: '#00BCD4',
          light: '#00CED1',
          dark: '#008B8B',
        },
        coral: {
          DEFAULT: '#E57373',
          light: '#EF9A9A',
          dark: '#C62828',
        },
        purple: {
          DEFAULT: '#6B3FA0',
          light: '#9575CD',
          dark: '#4A148C',
        },
        sepia: {
          DEFAULT: '#D4B896',
          light: '#E8D4B8',
          dark: '#C4A882',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      backgroundImage: {
        'parchment': "url('/images/parchment-texture.png')",
        'biblical-art': "url('/images/biblical-artwork.png')",
      },
    },
  },
  plugins: [],
};

export default config;
