import plugin from 'tailwindcss/plugin';

export default plugin(
  function ({ addComponents, addUtilities }) {
    addComponents({});
    addUtilities({
      '.scrollbar-none': {
        /* IE and old Edge */
        '-ms-overflow-style': 'none',
        /* Firefox(2019년~) Chrome(2024년~), Edge(2024년~), Safari(v18.2~) */
        'scrollbar-width': 'none',
        /* old Chrome, old Safari and Opera */
        '&::-webkit-scrollbar': {
          display: 'none',
        },
      },
    });
  },
  {
    theme: {
      extend: {
        fontFamily: {},
        colors: {},
      },
    },
  },
);
