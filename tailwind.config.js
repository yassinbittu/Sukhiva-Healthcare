/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sukhiva: {
          navy: '#10477D',
          green: '#4B9B32',
          orange: '#F5A313',
          'navy-light': '#EAF1F8',
          'green-light': '#EEF6EA',
          'orange-light': '#FEF4E1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
